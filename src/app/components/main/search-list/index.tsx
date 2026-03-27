import { useDebounce } from "@/app/hooks/use-debounce";
import { useResolvedTheme } from "@/app/hooks/use-resolved-theme";
import { SearchResult } from "@/app/types/search";
import { UseQueryResult } from "@tanstack/react-query";
import Image from "next/image";
import SearchError from "./search-error";
import SearchLoading from "./search-loading";
import SearchedHistory from "./searched-history";
import SearchedList from "./searched-list";

export default function SearchList({
  isFocused,
  searchValue,
  searchQuery,
}: {
  isFocused: boolean;
  searchValue: string;
  searchQuery: UseQueryResult<SearchResult[], Error>;
}) {
  const debouncedSearchValue = useDebounce(searchValue, 1000);
  const { data: searchedList, isLoading, isSuccess, isError } = searchQuery;
  const { isDark, mounted } = useResolvedTheme();

  if (!mounted) {
    return null;
  }

  return (
    <div
      className={`absolute top-16 left-2 w-full duration-300 ease-out max-lg:top-8 max-lg:left-1 max-md:top-5 max-md:left-1 max-sm:top-10 max-sm:left-2 ${
        isFocused
          ? "z-10 translate-y-0 opacity-100"
          : "-z-10 -translate-y-2 opacity-0"
      }`}
    >
      <div className="relative">
        <div className="relative">
          <Image
            src={
              isDark
                ? "/images/dark_ver_search_list.png"
                : "/images/search_list.png"
            }
            alt="search list"
            width={1000}
            height={100}
            className="h-auto w-[1000px] max-lg:hidden"
          />

          {/* lg */}
          <Image
            src={
              isDark
                ? "/images/550/dark_ver_search_list.svg"
                : "/images/550/search_list.svg"
            }
            alt="search list"
            width={615}
            height={100}
            className="hidden h-auto w-[615px] md:block lg:hidden"
          />

          {/* md */}
          <Image
            src={
              isDark
                ? "/images/550/dark_ver_search_list.svg"
                : "/images/550/search_list.svg"
            }
            alt="search list"
            width={400}
            height={100}
            className="hidden h-auto w-[400px] sm:block md:hidden"
          />

          {/* sm */}
          <Image
            src={
              isDark
                ? "/images/320/dark_ver_search_list.svg"
                : "/images/320/search_list.svg"
            }
            alt="search list"
            width={340}
            height={100}
            className="h-auto w-[340px] sm:hidden"
          />
        </div>

        <div className="absolute top-10 left-1/2 h-[200px] w-full -translate-x-1/2 px-10 max-lg:top-6 max-lg:h-[140px] max-lg:px-5 max-md:top-5 max-md:h-[90px] max-md:px-3 max-sm:top-5 max-sm:h-[90px] max-sm:px-4">
          <div className="col scrollbar-hide h-full gap-2 overflow-y-auto">
            <SearchedHistory debouncedSearchValue={debouncedSearchValue} />

            <SearchLoading
              isLoading={isLoading}
              debouncedSearchValue={debouncedSearchValue}
            />

            <SearchError isError={isError} />

            <SearchedList
              isSuccess={isSuccess}
              searchedList={searchedList || []}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
