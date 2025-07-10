import { redirect } from "next/navigation";
import { getGeniusSearch } from "../apis/genius";
import ResultServer from "../components/result-server";

export default async function SearchResultPage({
  searchParams,
}: {
  searchParams: Promise<{ title: string; artist: string }>;
}) {
  const { title, artist } = await searchParams;
  try {
    const song = await getGeniusSearch(`${title} ${artist}`);

    if (!song?.[0]?.result) {
      redirect("/search-no-result");
    }

    return <ResultServer song={song[0].result} />;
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
