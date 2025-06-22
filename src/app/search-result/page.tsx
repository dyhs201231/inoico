"use client";

import { useSearchParams } from "next/navigation";

export default function SearchResultPage() {
  //search-result?title=네모의꿈&artist=아이유
  const searchParams = useSearchParams();
  const title = searchParams.get("title");
  const artist = searchParams.get("artist");

  return (
    <div className="flex h-screen w-screen items-center justify-center text-5xl font-bold">
      SearchResultPage
      <br />
      {title}
      <br />
      {artist}
    </div>
  );
}
