import Image from "next/image";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";

import SearchBarButton from "../search-bar-button";

import useIdentify from "@/app/hooks/mutations/use-identify";
import useDarkMode from "@/app/hooks/use-darkmode";

import { SearchResult } from "@/app/types/search";

export default function SearchBar({
  isFocused,
  searchValue,
  searchResults,
  setIsFocused,
  setSearchValue,
}: {
  isFocused: boolean;
  searchValue: string;
  searchResults: SearchResult[];
  setIsFocused: (isFocused: boolean) => void;
  setSearchValue: (searchValue: string) => void;
}) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [showTooltip, setShowTooltip] = useState(false);

  const { startRecording, isLoading } = useIdentify();
  const { isDarkMode } = useDarkMode();

  const handleImageClick = () => {
    inputRef.current?.focus();
  };

  const handleRecorded = async () => {
    await startRecording();
  };

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setSearchValue(searchValue);
    setIsFocused(true);

    if (searchResults && searchResults.length > 0) {
      const { title, artist_names } = searchResults[0]?.result;

      router.push(
        `/search-result?title=${encodeURIComponent(title)}&artist=${encodeURIComponent(artist_names as string)}`
      );
    }
  };

  return (
    <>
      {isLoading ? (
        <div className="row center">
          <Image
            src={
              isDarkMode
                ? "/images/dark_ver_listening.png"
                : "/images/listening.png"
            }
            alt="loading"
            width={230}
            height={50}
            className="row center mt-10"
          />
        </div>
      ) : (
        <div className="relative mx-auto w-full max-w-4xl">
          <Image
            src={
              isDarkMode
                ? "/images/dark_ver_search_bar.png"
                : "/images/search_bar.png"
            }
            alt="search bar"
            width={1000}
            height={100}
            className="h-auto w-full cursor-pointer"
            onClick={handleImageClick}
            priority
          />

          {showTooltip && !isFocused && (
            <div className="absolute top-24 z-20 flex items-center gap-3">
              <Image
                src={
                  isDarkMode
                    ? "/images/dark_ver_search_bar_tooltip.png"
                    : "/images/search_bar_tooltip.png"
                }
                alt="search tooltip"
                width={314}
                height={76}
                className="h-auto"
              />

              <span
                className={`absolute top-7 left-7 flex items-center justify-center text-[30px] ${isDarkMode ? "text-black" : "text-white"}`}
              >
                Search for a song or artist.
              </span>
            </div>
          )}

          <form
            onSubmit={handleSearch}
            className="absolute top-7 right-20 left-4 flex w-full items-center justify-between"
          >
            <input
              ref={inputRef}
              type="text"
              value={searchValue}
              onChange={e => setSearchValue(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setTimeout(() => setIsFocused(false), 200)}
              onMouseEnter={() => setShowTooltip(true)}
              onMouseLeave={() => setShowTooltip(false)}
              placeholder={isFocused ? "" : "Search..."}
              className="w-full border-none bg-transparent text-3xl text-[var(--foreground)] placeholder-[var(--foreground)] outline-none"
            />

            <div className="absolute right-14 bottom-3 flex items-center justify-end gap-7">
              <SearchBarButton
                type="button"
                src={
                  isDarkMode
                    ? "/icons/dark_ver_search_audio.svg"
                    : "/icons/search_audio.svg"
                }
                width={25}
                height={22}
                onClick={handleRecorded}
              />

              <SearchBarButton
                type="submit"
                src={
                  isDarkMode
                    ? "/icons/dark_ver_search.svg"
                    : "/icons/search.svg"
                }
                width={30}
                height={20}
              />
            </div>
          </form>
        </div>
      )}
    </>
  );
}
