"use client";

import Image from "next/image";
import Link from "next/link";

import useDarkMode from "@/app/hooks/use-darkmode";

export default function Logo() {
  const { isDarkMode } = useDarkMode();

  return (
    <Link href="/" className="relative">
      <div className="flex w-full justify-end gap-5">
        <Image
          src={isDarkMode ? "/images/dark_ver_note4.png" : "/images/note4.png"}
          alt="note"
          width={30}
          height={10}
          className="animate-pulse-fade absolute -top-3 right-11 -translate-y-8 transform"
          style={{ animationDelay: "2.1s" }}
        />

        <Image
          src={isDarkMode ? "/images/dark_ver_note3.png" : "/images/note3.png"}
          alt="note"
          width={30}
          height={10}
          className="animate-pulse-fade absolute -top-4 right-10 translate-x-8 transform"
          style={{ animationDelay: "1.4s" }}
        />

        <Image
          src={isDarkMode ? "/images/dark_ver_note2.png" : "/images/note2.png"}
          alt="note"
          width={18}
          height={9}
          className="animate-pulse-fade absolute -top-8 right-14 translate-y-8 transform"
          style={{ animationDelay: "0.7s" }}
        />

        <Image
          src={isDarkMode ? "/images/dark_ver_note1.png" : "/images/note1.png"}
          alt="note"
          width={12}
          height={9}
          className="animate-pulse-fade absolute -top-4 right-12 -translate-x-8 transform"
          style={{ animationDelay: "0s" }}
        />
      </div>

      <Image
        src={
          isDarkMode
            ? "/images/dark_ver_main_logo.png"
            : "/images/main_logo.png"
        }
        alt="main logo"
        width={430}
        height={98}
      />
    </Link>
  );
}
