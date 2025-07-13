"use client";

import {
  CoffeeMatchProps,
  ResultProps,
  SongInfoProps,
} from "@/app/types/result";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useGetGeniusSearch } from "../../hooks/queries/use-get-genius-search";
import { coffeeMatching } from "../../lib/coffee-matching";
import CoffeeMatch from "./coffee-match";
import Matching from "./matching";
import ResultPaper from "./result-paper";
import SongInfo from "./song-info";

export default function Result({ title, artist }: ResultProps) {
  const router = useRouter();

  const {
    data: song,
    isSuccess,
    isLoading,
    isError,
  } = useGetGeniusSearch(`${title} ${artist}`);

  const [matchedCoffee, setMatchedCoffee] = useState<CoffeeMatchProps | null>(
    null
  );
  const [songData, setSongData] = useState<SongInfoProps | null>(null);

  useEffect(() => {
    if (isError) {
      router.push("/search-no-result");
      return;
    }

    if (!isSuccess) {
      return;
    }

    if (song?.[0]?.result) {
      setSongData(song[0].result as SongInfoProps);
      setMatchedCoffee(coffeeMatching(song[0].result));
    }
  }, [song, isSuccess, isError, router]);

  if (isLoading) {
    return <Matching />;
  }

  return (
    isSuccess &&
    songData &&
    matchedCoffee && (
      <ResultPaper>
        <SongInfo songData={songData} />
        <CoffeeMatch matchedCoffee={matchedCoffee} />
      </ResultPaper>
    )
  );
}
