"use client";

import Image from "next/image";
import Link from "next/link";

import useDarkMode from "@/app/hooks/use-darkmode";

export default function Logo() {
  const { isDarkMode } = useDarkMode();

  const FIRST_SMOKE = ["i", "no", "rae"];
  const SECOND_SMOKE = ["i", "co", "fee"];

  return (
    <Link href="/" className="relative">
      <div className="absolute -top-24 left-[82%]">
        <div className="flex w-[90%] justify-end gap-2 text-lg font-semibold">
          <div className="flex flex-col items-start">
            {FIRST_SMOKE.map((char, index) => (
              <div
                key={index}
                className="animate-float opacity-0"
                style={{
                  animationDelay: `${index * 0.3}s`,
                  animationFillMode: "forwards",
                }}
              >
                {char}
              </div>
            ))}
          </div>

          <div className="relative top-10">
            {SECOND_SMOKE.map((char, index) => (
              <div
                key={index + 4}
                className="animate-float opacity-0"
                style={{
                  animationDelay: `${(index + 4) * 0.3}s`,
                  animationFillMode: "forwards",
                }}
              >
                {char}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* desktop */}
      <Image
        src={
          isDarkMode
            ? "/images/dark_ver_main_logo.png"
            : "/images/main_logo.png"
        }
        alt="main logo"
        width={430}
        height={98}
        className="hidden lg:block"
      />

      {/* tablet */}
      <Image
        src={
          isDarkMode
            ? "/images/dark_ver_main_logo.png"
            : "/images/main_logo.png"
        }
        alt="main logo"
        width={300}
        height={60}
        className="hidden md:block lg:hidden"
      />

      {/* mobile */}
      <Image
        src={
          isDarkMode
            ? "/images/dark_ver_main_logo.png"
            : "/images/main_logo.png"
        }
        alt="main logo"
        width={220}
        height={50}
        className="md:hidden"
      />
    </Link>
  );
}
