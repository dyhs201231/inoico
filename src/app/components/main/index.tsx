"use client";

import { useState } from "react";
import Logo from "./logo";
import SearchBar from "./search-bar";
import SearchList from "./search-list";

export default function Main() {
  const [isFocused, setIsFocused] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  return (
    <main className="col center h-full w-full">
      <Logo />

      <div className="relative">
        <SearchBar
          setIsFocused={setIsFocused}
          searchValue={searchValue}
          setSearchValue={setSearchValue}
        />
        <SearchList isFocused={isFocused} searchValue={searchValue} />
      </div>
    </main>
  );
}
