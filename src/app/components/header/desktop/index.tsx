"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";

export default function DesktopHeader() {
  const router = useRouter();
  const pathname = usePathname();
  const isSearchResultPage = pathname === "/search-result";

  return (
    <header className="row fixed top-0 right-0 left-0 mx-[25px] mt-[25px] items-center justify-between">
      {isSearchResultPage ? (
        <div onClick={() => router.push("/")}>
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
