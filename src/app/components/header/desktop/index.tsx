"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

import useDarkMode from "@/app/hooks/use-darkmode";

export default function DesktopHeader() {
  const router = useRouter();
  const pathname = usePathname();
  const isSearchResultPage = pathname === "/search-result";

  const [mode, setMode] = useState(false);
  const { isDarkMode, onDarkMode } = useDarkMode();

  const handleMode = () => {
    setMode(!mode);
    onDarkMode(!mode);
  };

  return (
    <header
      className={`row fixed top-0 right-0 left-0 z-50 items-center justify-between px-[25px] py-[25px] ${
        isDarkMode ? "bg-[#111111]" : "bg-white"
      }`}
    >
      {isSearchResultPage ? (
        <div onClick={() => router.push("/")}>
          <Image
            src={
              isDarkMode
                ? "/images/dark_ver_small_logo.png"
                : "/images/small_logo.png"
            }
            alt="inoico logo"
            width={110}
            height={24}
          />
        </div>
      ) : (
        <div />
      )}

      <div
        className={`rounded-full p-[13px] max-md:p-3 ${isDarkMode ? "" : "bg-gray-300"}`}
        onClick={handleMode}
      >
        <div className="relative h-5 w-5 max-md:h-4 max-md:w-4">
          <Image
            src={isDarkMode ? "/icons/lightmode.svg" : "/icons/darkmode.svg"}
            alt={isDarkMode ? "dark mode" : "light mode"}
            fill
          />
        </div>
      </div>
    </header>
  );
}
