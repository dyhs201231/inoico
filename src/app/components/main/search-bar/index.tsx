"use client";

import Image from "next/image";
import { useRef, useState } from "react";

import SearchBarButton from "../search-bar-button";

export default function SearchBar() {
  const [searchValue, setSearchValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  // TODO:추후 기능 추가 예정
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();

    console.log(searchValue);
  };

  const handleImageClick = () => {
    inputRef.current?.focus();
  };

  return (
    <div className="relative mx-auto w-full max-w-4xl">
      <Image
        src="/images/search_bar.png"
        alt="search bar"
        width={1000}
        height={100}
        className="h-auto w-full cursor-pointer"
        onClick={handleImageClick}
      />

      <form
        onSubmit={handleSearch}
        className="absolute top-7 right-20 left-4 flex items-center justify-start"
      >
        <input
          ref={inputRef}
          type="text"
          value={searchValue}
          onChange={e => setSearchValue(e.target.value)}
          placeholder="Search..."
          className="w-full border-none bg-transparent text-3xl text-gray-800 placeholder-black outline-none focus:placeholder-transparent"
        />
      </form>

      <div className="row pointer-events-none absolute bottom-10 w-[95%] justify-end gap-5">
        <SearchBarButton
          src="/icons/search_audio.svg"
          width={25}
          height={22}
          onClick={() => {}}
        />

        <SearchBarButton
          src="/icons/search.svg"
          width={30}
          height={20}
          onClick={() => {}}
        />
      </div>
    </div>
  );
}
