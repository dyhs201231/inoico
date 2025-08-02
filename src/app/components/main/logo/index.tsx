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
      <div className="absolute -top-24 left-[82%] max-lg:-top-20 max-lg:left-[80%] max-md:-top-16 max-md:left-[79%] max-sm:-top-12 max-sm:left-[80%]">
        <div className="flex w-[90%] justify-end gap-2 text-lg font-semibold max-lg:gap-2 max-lg:text-base max-md:gap-1.5 max-md:text-sm max-sm:gap-1 max-sm:text-xs">
          <div className="col items-start gap-4 leading-3 max-lg:gap-3 max-md:gap-2 max-sm:gap-1">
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

          <div className="col relative top-10 gap-4 leading-3 max-lg:top-8 max-lg:gap-3 max-md:top-5 max-md:gap-2 max-sm:top-4 max-sm:gap-1">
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
