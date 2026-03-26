import Image from "next/image";
import { useRouter } from "next/navigation";

import { useResolvedTheme } from "@/app/hooks/use-resolved-theme";
import { buildSearchResultUrl } from "@/app/lib/build-search-result-url";
import { SearchResult } from "@/app/types/search";

export default function SearchedList({
  isSuccess,
  searchedList,
}: {
  isSuccess: boolean;
  searchedList: SearchResult[];
}) {
  const router = useRouter();
  const { isDark, mounted } = useResolvedTheme();

  const handleClick = (song: SearchResult) => {
    router.push(
      buildSearchResultUrl({
        title: song.result.title,
        artist: song.result.artist_names,
        spotifyId: song.result.spotify_id,
        isrc: song.result.isrc,
      })
    );

    const songHistory = JSON.parse(
      localStorage.getItem("song-history") || "[]"
    );

    if (songHistory) {
      songHistory.push(song);
      localStorage.setItem("song-history", JSON.stringify(songHistory));

      return;
    }

    localStorage.setItem("song-history", JSON.stringify([song]));
  };

  if (!mounted) {
    return null;
  }

  return (
    isSuccess &&
    searchedList.length > 0 &&
    searchedList.map((song: SearchResult, index: number) => (
      <div key={index} className="col w-full">
        <div
          className="row cursor-pointer items-center gap-5 max-lg:gap-3 max-md:gap-3"
          onClick={() => handleClick(song)}
        >
          <div className="relative h-12 w-12 max-md:!h-8 max-md:!w-8">
            <Image
              src={song.result.song_art_image_thumbnail_url}
              alt="song art"
              fill
              className="object-cover"
              sizes="48px"
            />
          </div>

          <div className="line-clamp-1 text-3xl max-lg:text-xl max-md:text-sm">
            {`${song.result.title} - ${song.result.artist_names}`}
          </div>
        </div>

        {index !== searchedList.length - 1 && (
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
    ))
  );
}
