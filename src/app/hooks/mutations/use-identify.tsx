import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";

import { identifyAudio } from "@/app/apis/acrcloud";

import { SongInfo } from "@/app/types/search-audio";

export default function useIdentify() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const recorderRef = useRef<MediaRecorder | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const audioChunksRef = useRef<BlobPart[]>([]);

  const { mutateAsync: identify } = useMutation({
    mutationFn: identifyAudio,
    onSuccess: (data: SongInfo) => {
      if (data.title && data.artist) {
        const title = encodeURIComponent(data.title);
        const artist = encodeURIComponent(data.artist);
        const url = `/search-result?title=${title}&artist=${artist}`;

        setIsLoading(false);
        router.push(url);
      }
    },
    onError: () => {
      router.push("/search-no-result");
      setIsLoading(false);
    },
  });

  const startRecording = async () => {
    setIsLoading(true);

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

  return { startRecording, isLoading };
}
