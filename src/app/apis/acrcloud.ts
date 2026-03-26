import axios from "axios";

import { redirect } from "next/navigation";
import { IdentifyResponse, SongInfo } from "../types/search-audio";

export const identifyAudio = async (audioBlob: Blob): Promise<SongInfo> => {
  const formData = new FormData();

  formData.append("sample", audioBlob, "sample.bin");
  formData.append("sample_bytes", audioBlob.size.toString());

  try {
    const result = await axios.post("/api/identify", formData);

    if (result.status === 404) {
      redirect("/search-no-result?type=audio");
    }

    if (result.status !== 200) {
      throw new Error("음악 검색 요청 실패");
    }

    const response: IdentifyResponse = result.data;

    if (!response || !response.title || !response.artists?.length) {
      throw new Error("음악 검색에 실패했습니다.");
    }

    const songInfo = {
      title: response.title,
      artist: response.artists[0].name,
      release_date: response.release_date || "",
      isrc: response.isrc || "",
    };

    return songInfo;
  } catch {
    redirect("/search-no-result?type=audio");
  }
};
