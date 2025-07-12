import useDarkMode from "@/app/hooks/use-darkmode";
import { useDebounce } from "@/app/hooks/use-debounce";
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
  const debouncedSearchValue = useDebounce(searchValue, 300);
  const { data: searchedList, isLoading, isSuccess, isError } = searchQuery;
  const { isDarkMode } = useDarkMode();

  return (
    <div
      className={`absolute top-14 left-2 w-full duration-300 ease-out ${
        isFocused
          ? "z-10 translate-y-0 opacity-100"
          : "-z-10 -translate-y-2 opacity-0"
      }`}
    >
      <div className="relative">
        <div className="relative">
          <Image
            src={
              isDarkMode
                ? "/images/dark_ver_search_list.png"
                : "/images/search_list.png"
            }
            alt="search list"
            width={1000}
            height={100}
            className="h-auto w-full max-w-4xl"
          />
        </div>

        <div className="absolute top-1/2 left-1/2 h-[250px] w-full -translate-x-1/2 -translate-y-1/2 p-10">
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
