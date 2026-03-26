import { redirect } from "next/navigation";
import ResultServer from "../components/result-server";

import { getSpotifySongInfo } from "../lib/spotify";
import { SearchResultPageParams } from "../types/search";

export default async function SearchResultPage({
  searchParams,
}: {
  searchParams: Promise<SearchResultPageParams>;
}) {
  const { title, artist, spotify_id, isrc, release_date } = await searchParams;

  if (!spotify_id && (!title || !artist)) {
    redirect("/search-no-result");
  }

  try {
    const song = await getSpotifySongInfo({
      title,
      artist,
      spotifyId: spotify_id,
      isrc,
      releaseDate: release_date,
    });

    if (!song) {
      redirect("/search-no-result");
    }

    return (
      <div className="center flex min-h-screen w-full min-w-0">
        <ResultServer song={song} />
      </div>
    );
  } catch {
    redirect("/search-no-result");
  }
}

// export default async function SearchResultPage({
//   searchParams,
// }: {
//   searchParams: Promise<{ title: string; artist: string }>;
// }) {
//   const { title, artist } = await searchParams;

//   return <Result title={title} artist={artist} />;
// }
