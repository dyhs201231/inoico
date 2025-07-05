import axios from "axios";

export const getGeniusSearch = async (text: string) => {
  const response = await axios.get(
    `${process.env.NEXT_PUBLIC_API_URL!}/api/search?q=${text}`
  );

  return response.data;
};
