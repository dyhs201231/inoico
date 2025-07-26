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
      <div className="center fixed top-0 left-0 z-50 flex h-10 w-10 bg-red-500 text-base font-bold text-black max-lg:bg-amber-500 max-md:bg-amber-300 max-sm:bg-green-400">
        <div className="max-lg:hidden">기존</div>
        <div className="hidden md:block lg:hidden">lg 900</div>
        <div className="hidden sm:block md:hidden">md 550</div>
        <div className="sm:hidden">sm 320</div>
      </div>

      {isLoading ? (
        <Listening className="mt-10" />
      ) : (
        <div className="relative mx-auto w-full max-w-[1000px] max-lg:w-[615px] max-md:w-[400px] max-sm:w-[250px]">
          <>
            {/* 기존 */}
            <Image
              src={
                isDarkMode
                  ? "/images/dark_ver_search_bar.png"
                  : "/images/search_bar.png"
              }
              alt="search bar"
              width={1000}
              height={100}
              className="h-auto w-full cursor-pointer max-lg:hidden"
              onClick={handleImageClick}
              priority
            />

            {/* lg 900 */}
            <Image
              src={
                isDarkMode
                  ? "/images/900/dark_ver_search_bar.svg"
                  : "/images/900/search_bar.svg"
              }
              alt="search bar"
              width={615}
              height={56}
              className="hidden h-auto w-full cursor-pointer md:block lg:hidden"
              onClick={handleImageClick}
              priority
            />

            {/* md 550 */}
            <Image
              src={
                isDarkMode
                  ? "/images/550/dark_ver_search_bar.svg"
                  : "/images/550/search_bar.svg"
              }
              alt="search bar"
              width={500}
              height={43}
              className="hidden h-auto w-full cursor-pointer sm:block md:hidden"
              onClick={handleImageClick}
              priority
            />

            {/* sm 320 */}
            <Image
              src={
                isDarkMode
                  ? "/images/320/dark_ver_search_bar.svg"
                  : "/images/320/search_bar.svg"
              }
              alt="search bar"
              width={250}
              height={43}
              className="h-auto w-full cursor-pointer sm:hidden"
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
            className="absolute top-0 left-0 flex h-full w-full items-center justify-between pr-40 pl-4 max-lg:pr-20 max-lg:pl-4 max-md:pr-20 max-md:pl-4"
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
              className="w-full border-none bg-transparent text-3xl outline-none max-lg:text-xl max-md:text-xl"
            />

            {/* 기존 */}
            <div className="absolute right-10 bottom-10 flex items-center justify-end gap-7 max-lg:hidden">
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

            {/* lg 900 */}
            <div className="absolute right-6 bottom-6 hidden items-center justify-end gap-3 md:flex lg:hidden">
              <SearchBarButton
                type="button"
                src={
                  isDarkMode
                    ? "/icons/320/dark_ver_search_audio.svg"
                    : "/icons/320/search_audio.svg"
                }
                width={16}
                height={26}
                onClick={handleRecorded}
              />

              <SearchBarButton
                type="submit"
                src={
                  isDarkMode
                    ? "/icons/320/dark_ver_search.svg"
                    : "/icons/320/search.svg"
                }
                width={17}
                height={21}
              />
            </div>

            {/* md 550 */}
            <div className="absolute right-4 bottom-5 hidden items-center justify-end gap-3 sm:flex md:hidden">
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

            {/* sm 320 */}
            <div className="absolute right-4 bottom-4 flex items-center justify-end gap-3 sm:hidden">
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
