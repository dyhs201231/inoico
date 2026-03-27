import { SearchResultUrlParams } from "@/app/types/search";

export function buildSearchResultUrl({
  title,
  artist,
  spotifyId,
  isrc,
  releaseDate,
}: SearchResultUrlParams): string {
  const searchParams = new URLSearchParams({
    title,
    artist,
  });

  if (spotifyId) {
    searchParams.set("spotify_id", spotifyId);
  }

  if (isrc) {
    searchParams.set("isrc", isrc);
  }

  if (releaseDate) {
    searchParams.set("release_date", releaseDate);
  }

  return `/search-result?${searchParams.toString()}`;
}
