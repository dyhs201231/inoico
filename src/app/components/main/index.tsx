"use client";

import { useState } from "react";

import Logo from "./logo";
import SearchBar from "./search-bar";
import SearchList from "./search-list";

import useIdentify from "@/app/hooks/mutations/use-identify";
import { useGetGeniusSearch } from "@/app/hooks/queries/use-get-genius-search";
import { useDebounce } from "@/app/hooks/use-debounce";
import MobileInfo from "./mobile-info";

export default function Main() {
  const [isFocused, setIsFocused] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  const debouncedSearchValue = useDebounce(searchValue, 300);
  const searchQuery = useGetGeniusSearch(debouncedSearchValue);
  const { startRecording, isLoading } = useIdentify();

  return (
    <main className="col center relative h-full w-full px-4">
      <Logo />

      <div className="relative">
        <SearchBar
          isFocused={isFocused}
          isLoading={isLoading}
          setIsFocused={setIsFocused}
          searchValue={searchValue}
          setSearchValue={setSearchValue}
          searchResults={searchQuery.data}
          startRecording={startRecording}
        />

        {!isLoading && (
          <SearchList
            isFocused={isFocused}
            searchValue={searchValue}
            searchQuery={searchQuery}
          />
        )}
      </div>

      <MobileInfo />
    </main>
  );
}
