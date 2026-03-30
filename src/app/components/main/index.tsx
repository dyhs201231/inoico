"use client";

import { useState } from "react";

import Logo from "./logo";
import SearchBar from "./search-bar";
import SearchList from "./search-list";

import useIdentify from "@/app/hooks/mutations/use-identify";
import { useGetSongSearch } from "@/app/hooks/queries/use-get-song-search";
import { useDebounce } from "@/app/hooks/use-debounce";
import Listening from "./listening";
import MobileInfo from "./mobile-info";

export default function Main() {
  const [isFocused, setIsFocused] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  const debouncedSearchValue = useDebounce(searchValue, 1000);
  const searchQuery = useGetSongSearch(debouncedSearchValue);
  const { startRecording, isLoading, isError } = useIdentify();

  return (
    <main className="col center relative h-full w-full px-4">
      <Logo />

      <div className="relative">
        {isLoading || isError ? (
          <Listening className="mt-10" />
        ) : (
          <>
            <SearchBar
              isFocused={isFocused}
              setIsFocused={setIsFocused}
              searchValue={searchValue}
              setSearchValue={setSearchValue}
              searchResults={searchQuery.data || []}
              startRecording={startRecording}
            />

            <SearchList
              isFocused={isFocused}
              searchValue={searchValue}
              searchQuery={searchQuery}
            />
          </>
        )}
      </div>

      <MobileInfo />
    </main>
  );
}
