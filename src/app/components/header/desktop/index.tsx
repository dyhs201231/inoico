"use client";

import { useTheme } from "next-themes";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function DesktopHeader() {
  const { theme, setTheme } = useTheme();
  const router = useRouter();
  const pathname = usePathname();
  const isSearchResultPage = pathname === "/search-result";
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const handleMode = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <header className="row bg-background fixed top-0 right-0 left-0 z-50 items-center justify-between px-[25px] py-[25px]">
      {isSearchResultPage ? (
        <div onClick={() => router.push("/")}>
          <Image
            src={
              theme === "dark"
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
        className={`rounded-full p-[13px] max-md:p-3 ${theme === "dark" ? "" : "bg-gray-300"}`}
        onClick={handleMode}
      >
        <div className="relative h-5 w-5 max-md:h-4 max-md:w-4">
          <Image
            src={
              theme === "dark" ? "/icons/lightmode.svg" : "/icons/darkmode.svg"
            }
            alt={theme === "dark" ? "dark mode" : "light mode"}
            fill
          />
        </div>
      </div>
    </header>
  );
}
