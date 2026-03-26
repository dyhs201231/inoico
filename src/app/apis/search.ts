import axios from "axios";
import { SearchResult } from "@/app/types/search";

export const getSongSearch = async (text: string): Promise<SearchResult[]> => {
  const response = await axios.get("/api/search", {
    params: {
      q: text,
    },
  });

  return response.data;
};
