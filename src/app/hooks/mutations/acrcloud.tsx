import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useRef } from "react";

import { IdentifyResponse, SongInfo } from "@/app/types/search-audio";

export default function useIdentify() {
  const router = useRouter();

  const recorderRef = useRef<MediaRecorder | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const audioChunksRef = useRef<BlobPart[]>([]);

  const identifyAudio = async (audioBlob: Blob): Promise<SongInfo> => {
    const formData = new FormData();
    formData.append("sample", audioBlob, "sample.bin");
    formData.append("sample_bytes", audioBlob.size.toString());

    const result = await fetch("/api/identify", {
      method: "POST",
      body: formData,
    });

    if (!result.ok) {
      await result.text();
      throw new Error("음악 검색 요청 실패");
    }

    const response: IdentifyResponse = await result.json();

    if (!response || !response.title || !response.artists?.length) {
      throw new Error("음악 검색에 실패했습니다.");
    }

    const songInfo = {
      title: response.title,
      artist: response.artists[0].name,
    };

    return songInfo;
  };

  const { mutateAsync: identify } = useMutation({
    mutationFn: identifyAudio,
    onSuccess: (data: SongInfo) => {
      if (data.title && data.artist) {
        const title = encodeURIComponent(data.title);
        const artist = encodeURIComponent(data.artist);
        const url = `/search-result?title=${title}&artist=${artist}`;

        router.push(url);
      }
    },
    onError: () => {
      router.push("/search-no-result");
    },
  });

  const startRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

    const recorder = new MediaRecorder(stream, {
      mimeType: "audio/webm;codecs=opus",
    });

    recorder.ondataavailable = e => {
      audioChunksRef.current.push(e.data);
    };

    recorder.onstop = () => {
      const blob = new Blob(audioChunksRef.current, { type: "audio/webm" });

      identify(blob);
    };

    recorderRef.current = recorder;
    recorder.start();

    timeoutRef.current = setTimeout(() => {
      recorderRef.current?.stop();
    }, 5000);
  };

  return startRecording;
}
