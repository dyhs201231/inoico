import { useResolvedTheme } from "@/app/hooks/use-resolved-theme";
import { buildSearchResultUrl } from "@/app/lib/build-search-result-url";
import { SearchResult } from "@/app/types/search";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function SearchedHistory({
  debouncedSearchValue,
}: {
  debouncedSearchValue: string;
}) {
  const router = useRouter();
  const [songHistory, setSongHistory] = useState<SearchResult[]>([]);
  const { isDark, mounted } = useResolvedTheme();

  useEffect(() => {
    if (typeof window !== "undefined") {
      const history = JSON.parse(localStorage.getItem("song-history") || "[]");
      setSongHistory(history);
    }
  }, []);

  const handleClick = (song: SearchResult) => {
    router.push(
      buildSearchResultUrl({
        title: song.result.title,
        artist: song.result.artist_names,
        spotifyId: song.result.spotify_id,
        isrc: song.result.isrc,
      })
    );
  };

  if (!mounted) {
    return null;
  }

  const handleDeleteHistory = (e: React.MouseEvent, index: number) => {
    e.stopPropagation();

    const updatedHistory = songHistory.filter((_, i) => i !== index);
    setSongHistory(updatedHistory);

    if (typeof window !== "undefined") {
      localStorage.setItem("song-history", JSON.stringify(updatedHistory));
    }
  };

  return (
    <>
      {debouncedSearchValue.length === 0 && songHistory.length === 0 && (
        <div className="row center h-full w-full">
          <div className="text-3xl">No history</div>
        </div>
      )}

      {debouncedSearchValue.length === 0 &&
        songHistory.length > 0 &&
        songHistory.map((song: SearchResult, index: number) => (
          <div key={index} className="col w-full">
            <div
              className="row cursor-pointer items-center justify-between"
              onClick={() => handleClick(song)}
            >
              <div className="row items-center gap-5 max-md:gap-3">
                <div className="relative h-12 w-12 max-lg:h-10 max-lg:w-10 max-md:h-8 max-md:w-8">
                  <Image
                    src={song.result.song_art_image_thumbnail_url}
                    alt="song art"
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="line-clamp-1 text-3xl max-lg:text-xl max-md:text-sm">
                  {`${song.result.title} - ${song.result.artist_names}`}
                </div>
              </div>

              <button
                onClick={e => handleDeleteHistory(e, index)}
                className="row center h-10 w-14 cursor-pointer pr-4 text-5xl max-lg:h-10 max-lg:w-10 max-lg:pr-0 max-lg:text-4xl max-md:h-8 max-md:w-8 max-md:pr-2 max-md:text-3xl"
              >
                <div className="h-fit w-fit rotate-45 leading-0">+</div>
              </button>
            </div>

            {index !== songHistory.length - 1 && (
              <Image
                src={
                  isDark
                    ? "/images/dark_ver_search_list_line.png"
                    : "/images/search_list_line.png"
                }
                alt="search list line"
                width={1000}
                height={100}
                className="h-auto w-full"
              />
            )}
          </div>
        ))}
    </>
  );
}
