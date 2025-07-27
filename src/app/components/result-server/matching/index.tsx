"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import useDarkMode from "@/app/hooks/use-darkmode";

export default function Matching() {
  const [isVisible, setIsVisible] = useState(true);

  const { isDarkMode } = useDarkMode();

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) {
    return null;
  }

  return (
    <div
      className={`row center bg-opacity-90 fixed inset-0 z-50 h-screen w-screen ${
        isDarkMode ? "bg-black" : "bg-white"
      }`}
    >
      <div className="relative">
        <Image
          src={
            isDarkMode
              ? "/images/dark_ver_matching.svg"
              : "/images/matching.svg"
          }
          alt="loading"
          width={230}
          height={50}
          priority
        />
      </div>
    </div>
  );
}
