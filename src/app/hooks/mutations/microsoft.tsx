import { getBibleByEnglish } from "@/app/apis/microsoft";
import { BIBLE_BOOKS, KoreanBibleBook } from "@/app/constants/bible-books";
import BIBLE from "@/app/constants/bible.json";
import { getNthKey } from "@/app/lib/get-Nth-key";
import { getRandomIndex } from "@/app/lib/get-random-index";
import { useMutation } from "@tanstack/react-query";
import { useEffect, useState } from "react";

export default function useGetBibleByEnglish() {
  const [type, setType] = useState("");
  const [content, setContent] = useState("");
  const [jangJul, setJangJul] = useState("");

  const bible = BIBLE as {
    [title: string]: {
      [jang: string]: string[];
    };
  };

  const title = getNthKey(bible, getRandomIndex(65))!;
  const jangArr = bible[title];
  const jang = getRandomIndex(Object.keys(jangArr).length);
  const julArr = jangArr[jang] as string[];
  const jul = getRandomIndex(julArr.length);
  const julContent = julArr[jul].split(" ").slice(2).join(" ");
  const bookType = julArr[jul].split(" ").slice(0, 1).join(" ");

  const {
    mutateAsync: translate,
    isPending,
    isSuccess,
  } = useMutation({
    mutationFn: async () => await getBibleByEnglish(julContent),

    onSuccess: data => {
      setType(BIBLE_BOOKS[bookType as KoreanBibleBook]);
      setJangJul(julArr[jul].split(" ")[1]);
      setContent(data[0].translations[0].text);
    },

    onError: error => {
      console.error(error);
    },
  });

  useEffect(() => {
    translate();
  }, [jul]);

  return { type, content, jangJul, isPending, isSuccess };
}
