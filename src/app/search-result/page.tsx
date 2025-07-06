"use client";

import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useGetGeniusSearch } from "../hooks/queries/use-get-genius-search";
import { coffeeMatching } from "../lib/coffee-matching";

export default function SearchResultPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const title = searchParams.get("title");
  const artist = searchParams.get("artist");

  const {
    data: song,
    isSuccess,
    isLoading,
    isError,
  } = useGetGeniusSearch(`${title} ${artist}`);

  const [matchedCoffee, setMatchedCoffee] = useState<any>(null);
  const [songData, setSongData] = useState<any>(null);

  useEffect(() => {
    if (!isSuccess) {
      return;
    }

    if (isError) {
      router.push("/search-no-result");
      return;
    }

    setSongData(song?.[0]?.result);
    setMatchedCoffee(coffeeMatching(song?.[0]?.result));
  }, [song]);

  console.log(matchedCoffee);

  console.log(songData);

  return (
    <>
      {isLoading && (
        <div className="row center relative h-screen w-screen pt-[100px]">
          <div className="relative">
            <Image
              src="/images/matching.png"
              alt="loading"
              width={230}
              height={50}
            />
          </div>
        </div>
      )}

      {isSuccess && songData?.title && (
        <div className="row center h-screen w-screen px-5 pt-[100px]">
          <div
            className="relative h-fit w-full max-w-[600px] p-5 pt-10 max-md:h-[600px] max-md:pt-12"
            style={{
              backgroundImage: "url(/images/search_result_rect.png)",
              backgroundSize: "100% 100%",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center",
            }}
          >
            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
              <div className="row center relative">
                <Image
                  src="/images/nail.png"
                  alt="nail"
                  width={50}
                  height={50}
                />
              </div>
            </div>

            <div className="col h-full gap-3 overflow-y-auto">
              <div className="row h-fit w-full justify-around max-md:flex-col max-md:items-center max-md:gap-2">
                <div className="row center relative h-[200px] w-[200px]">
                  <Image
                    src={songData.song_art_image_url}
                    alt="song art"
                    fill
                  />
                </div>

                <div className="col w-1/2 justify-center gap-2 text-3xl max-md:w-fit">
                  <div className="font-bold">{songData.title}</div>

                  <div className="">아티스트 {songData.artist_names}</div>

                  <div className="">
                    발매일 {songData.release_date_components.year}.
                    {songData.release_date_components.month < 10 && "0"}
                    {songData.release_date_components.month}.
                    {songData.release_date_components.day}.
                  </div>
                </div>
              </div>

              <div className="col center">
                <div className="relative h-[200px] w-[200px]">
                  <Image
                    src={matchedCoffee.image}
                    alt="matched coffee"
                    fill
                    className="object-contain"
                  />
                </div>

                <div className="text-3xl">{matchedCoffee.name}</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
