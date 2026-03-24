"use client";

import { useTheme } from "next-themes";
import Image from "next/image";

export default function Listening({ className }: { className?: string }) {
  const { theme } = useTheme();

  return (
    <div className="row center relative">
      <Image
        src={
          theme === "dark"
            ? "/images/dark_ver_listening.png"
            : "/images/listening.png"
        }
        alt="loading"
        width={230}
        height={50}
        className={`object-contain max-lg:hidden ${className || ""}`}
      />

      {/* lg */}
      <Image
        src={
          theme === "dark"
            ? "/images/900/dark_ver_listening.svg"
            : "/images/900/listening.svg"
        }
        alt="loading"
        width={210}
        height={55}
        className={`hidden object-contain md:block lg:hidden ${className || ""}`}
      />

      {/* md */}
      <Image
        src={
          theme === "dark"
            ? "/images/550/dark_ver_listening.svg"
            : "/images/550/listening.svg"
        }
        alt="loading"
        width={170}
        height={40}
        className={`hidden object-contain sm:block md:hidden ${className || ""}`}
      />

      {/* sm */}
      <Image
        src={
          theme === "dark"
            ? "/images/320/dark_ver_listening.svg"
            : "/images/320/listening.svg"
        }
        alt="loading"
        width={138}
        height={35}
        className={`object-contain sm:hidden ${className || ""}`}
      />
    </div>
  );
}
