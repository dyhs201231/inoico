"use client";

import { coffeeMatching } from "@/app/lib/coffee-matching";
import { SongInfoProps } from "@/app/types/result";
import CoffeeMatch from "./coffee-match";
import ResultPaper from "./result-paper";
import SongInfo from "./song-info";

export default function ResultServer({ song }: { song: SongInfoProps }) {
  return (
    <ResultPaper>
      <SongInfo songData={song} />
      <CoffeeMatch matchedCoffee={coffeeMatching(song)} />
    </ResultPaper>
  );
}
