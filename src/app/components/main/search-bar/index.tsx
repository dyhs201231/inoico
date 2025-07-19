import Image from "next/image";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";

import Listening from "../listening";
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
        <Listening className="mt-10" />
      ) : (
        <div className="relative mx-auto w-full max-w-4xl">
          <>
            {/* desktop */}
            <Image
              src={
                isDarkMode
                  ? "/images/dark_ver_search_bar.png"
                  : "/images/search_bar.png"
              }
              alt="search bar"
              width={1000}
              height={100}
              className="hidden h-auto w-full cursor-pointer lg:block"
              onClick={handleImageClick}
              priority
            />

            {/* tablet */}
            <Image
              src={
                isDarkMode
                  ? "/images/550/dark_ver_search_bar.svg"
                  : "/images/550/search_bar.svg"
              }
              alt="search bar"
              width={500}
              height={40}
              className="hidden h-auto w-full cursor-pointer md:block lg:hidden"
              onClick={handleImageClick}
              priority
            />

            {/* mobile */}
            <Image
              src={
                isDarkMode
                  ? "/images/320/dark_ver_search_bar.svg"
                  : "/images/320/search_bar.svg"
              }
              alt="search bar"
              width={250}
              height={40}
              className="h-auto w-full cursor-pointer md:hidden"
              onClick={handleImageClick}
              priority
            />
          </>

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
            className="absolute top-7 left-0 flex w-full items-center justify-between max-lg:top-3 max-lg:w-[500px] max-md:top-3 max-md:right-10 max-md:w-[250px]"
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
              className="w-full border-none bg-transparent pr-40 pl-4 text-3xl outline-none max-lg:pr-20 max-lg:pl-4 max-lg:text-xl max-md:pr-20 max-md:pl-4 max-md:text-xl"
            />

            {/* desktop */}
            <div className="absolute right-14 bottom-3 hidden items-center justify-end gap-7 lg:flex">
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

            {/* tablet */}
            <div className="absolute right-6 bottom-3 hidden items-center justify-end gap-3 md:flex lg:hidden">
              <SearchBarButton
                type="button"
                src={
                  isDarkMode
                    ? "/icons/320/dark_ver_search_audio.svg"
                    : "/icons/320/search_audio.svg"
                }
                width={16}
                height={16}
                onClick={handleRecorded}
              />

              <SearchBarButton
                type="submit"
                src={
                  isDarkMode
                    ? "/icons/320/dark_ver_search.svg"
                    : "/icons/320/search.svg"
                }
                width={16}
                height={16}
              />
            </div>

            {/* mobile */}
            <div className="absolute right-4 bottom-3 flex items-center justify-end gap-3 md:hidden">
              <SearchBarButton
                type="button"
                src={
                  isDarkMode
                    ? "/icons/320/dark_ver_search_audio.svg"
                    : "/icons/320/search_audio.svg"
                }
                width={13}
                height={20}
                onClick={handleRecorded}
              />

              <SearchBarButton
                type="submit"
                src={
                  isDarkMode
                    ? "/icons/320/dark_ver_search.svg"
                    : "/icons/320/search.svg"
                }
                width={14}
                height={16}
              />
            </div>
          </form>
        </div>
      )}
    </>
  );
}
