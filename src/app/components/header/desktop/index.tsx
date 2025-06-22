"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";

export default function DesktopHeader() {
  const pathname = usePathname();
  const isSearchResultPage = pathname === "/search-result";

  return (
    <header className="row mx-[25px] mt-[25px] items-center justify-between">
      {isSearchResultPage ? (
        <div>
          <Image
            src="/images/small_logo.png"
            alt="inoico logo"
            width={110}
            height={24}
          />
        </div>
      ) : (
        <div />
      )}

      <div className="rounded-full bg-gray-300 p-[13px]">
        <Image
          src="/icons/darkmode.svg"
          alt="dark mode"
          width={24}
          height={24}
        />
      </div>
    </header>
  );
}
