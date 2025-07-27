import { redirect } from "next/navigation";
import { getGeniusSearch } from "../apis/genius";
import ResultServer from "../components/result-server";

import { SongInfoProps } from "../types/result";

export default async function SearchResultPage({
  searchParams,
}: {
  searchParams: Promise<{
    title: string;
    artist: string;
    release_date?: string;
  }>;
}) {
  const { title, artist, release_date } = await searchParams;
  try {
    const song = await getGeniusSearch(`${title} ${artist}`);

    if (song[0].result.release_date_components === null && release_date) {
      const [year, month, day] = release_date.split("-").map(Number);

      (song[0].result as unknown as SongInfoProps).release_date_components = {
        year,
        month,
        day,
      };
    }

    if (!song?.[0]?.result) {
      redirect("/search-no-result");
    }

    return (
      <div className="center flex min-h-screen w-full min-w-0 pt-20">
        <ResultServer song={song[0].result} />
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
