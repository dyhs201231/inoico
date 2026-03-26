import { getSongSearch } from "@/app/apis/search";
import { SearchResult } from "@/app/types/search";
import { useQuery } from "@tanstack/react-query";

export function useGetSongSearch(text: string) {
  return useQuery<SearchResult[], Error>({
    queryKey: ["songSearch", text],
    queryFn: async () => await getSongSearch(text),
    enabled: !!text && text.length > 0,
    retry: false,
  });
}
