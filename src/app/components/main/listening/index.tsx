"use client";

import useDarkMode from "@/app/hooks/use-darkmode";
import Image from "next/image";

export default function Listening({ className }: { className?: string }) {
  const { isDarkMode } = useDarkMode();

  return (
    <div className="row center">
      <Image
        src={
          isDarkMode
            ? "/images/dark_ver_listening.png"
            : "/images/listening.png"
        }
        alt="loading"
        width={230}
        height={50}
        className={`row center ${className || ""}`}
      />
    </div>
  );
}
