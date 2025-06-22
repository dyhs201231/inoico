import axios from "axios";

export const getBibleByEnglish = async (text: string) => {
  const response = await axios.post(
    process.env.NEXT_PUBLIC_MICROSOFT_TRANSLATOR_API_URL!,
    [{ Text: text }],
    {
      headers: {
        "Ocp-Apim-Subscription-Key":
          process.env.NEXT_PUBLIC_MICROSOFT_TRANSLATOR_API_KEY!,
        "Ocp-Apim-Subscription-Region":
          process.env.NEXT_PUBLIC_MICROSOFT_TRANSLATOR_API_REGION!,
        "Content-Type": "application/json",
      },
    }
  );

  return response.data;
};
