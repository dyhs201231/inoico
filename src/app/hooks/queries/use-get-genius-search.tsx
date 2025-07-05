import { getGeniusSearch } from "@/app/apis/genius";
import { useQuery } from "@tanstack/react-query";

export function useGetGeniusSearch(text: string) {
  return useQuery({
    queryKey: ["geniusSearch", text],
    queryFn: async () => await getGeniusSearch(text),
    enabled: !!text && text.length > 0,
    retry: false,
  });
}
