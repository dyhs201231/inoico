import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";

import { identifyAudio } from "@/app/apis/acrcloud";
import { buildSearchResultUrl } from "@/app/lib/build-search-result-url";

import { SongInfo } from "@/app/types/search-audio";

export default function useIdentify() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const audioChunksRef = useRef<BlobPart[]>([]);

  const { mutateAsync: identify } = useMutation({
    mutationFn: identifyAudio,
    onSuccess: (data: SongInfo) => {
      if (data.title && data.artist) {
        const url = buildSearchResultUrl({
          title: data.title,
          artist: data.artist.replace(/\(.*?\)/g, "").trim(),
          isrc: data.isrc,
          releaseDate: data.release_date,
        });

        router.push(url);
      }
    },
    onError: () => {
      router.push("/search-no-result?type=audio");
      setIsError(true);
      setIsLoading(false);
    },
  });

  const cleanupStream = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => {
        track.stop();
      });

      streamRef.current = null;
    }

    if (
      typeof document !== "undefined" &&
      document.activeElement instanceof HTMLElement
    ) {
      document.activeElement.blur();
    }
  };

  const startRecording = async () => {
    setIsLoading(true);
    audioChunksRef.current = [];

    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    streamRef.current = stream;

    const recorder = new MediaRecorder(stream, {
      mimeType: "audio/webm;codecs=opus",
    });

    recorder.ondataavailable = e => {
      audioChunksRef.current.push(e.data);
    };

    recorder.onstop = () => {
      const blob = new Blob(audioChunksRef.current, { type: "audio/webm" });

      cleanupStream();

      identify(blob);
    };

    recorderRef.current = recorder;
    recorder.start();

    timeoutRef.current = setTimeout(() => {
      recorderRef.current?.stop();
    }, 5000);
  };

  return { startRecording, isLoading, isError };
}
