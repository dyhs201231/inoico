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
  const [isSuccess, setIsSuccess] = useState(false);
  const [isPending, setIsPending] = useState(false);

  const bible = BIBLE as {
    [title: string]: {
      [jang: string]: string[];
    };
  };

  const getSafeData = () => {
    if (!bible || Object.keys(bible).length === 0) {
      return null;
    }

    const title = getNthKey(bible, getRandomIndex(65));
    const selectedTitle = title || Object.keys(bible)[0];

    if (!selectedTitle) {
      return null;
    }

    const jangArr = bible[selectedTitle] || {};
    const jangKeys = Object.keys(jangArr);

    if (jangKeys.length === 0) {
      return null;
    }

    const jang = jangKeys[getRandomIndex(jangKeys.length)];
    const julArr = jangArr[jang] as string[];

    if (!Array.isArray(julArr) || julArr.length === 0) {
      return null;
    }

    const julIndex = getRandomIndex(julArr.length);
    const julText = julArr[julIndex];

    if (!julText || typeof julText !== "string") {
      return null;
    }

    const julTextParts = julText.split(" ");

    if (julTextParts.length < 3) {
      return null;
    }

    const julContent = julTextParts.slice(2).join(" ");
    const bookType = julTextParts.slice(0, 1).join(" ");

    return {
      julContent,
      bookType,
      julTextParts,
      julIndex,
    };
  };

  const safeData = getSafeData();

  const { mutateAsync: translate } = useMutation({
    mutationFn: async () => {
      if (!safeData) {
        throw new Error("성경 데이터를 불러올 수 없습니다.");
      }
      return await getBibleByEnglish(safeData.julContent);
    },

    onSuccess: data => {
      if (!safeData) {
        return;
      }

      if (data && data[0] && data[0].translations && data[0].translations[0]) {
        setType(
          BIBLE_BOOKS[safeData.bookType as KoreanBibleBook] || safeData.bookType
        );
        setJangJul(safeData.julTextParts[1] || "");
        setContent(data[0].translations[0].text || "");
      }
    },

    onError: error => {
      console.error(error);
    },
  });

  useEffect(() => {
    const loadTodaysBible = async () => {
      const today = new Date().toISOString().split("T")[0];
      const storedData = localStorage.getItem(today);

      if (storedData) {
        try {
          const { type, content, jangJul } = JSON.parse(storedData) as {
            type: string;
            content: string;
            jangJul: string;
          };

          setType(type || "");
          setContent(content || "");
          setJangJul(jangJul || "");
          setIsSuccess(true);
          setIsPending(false);

          return;
        } catch (error) {
          console.error("로컬 스토리지 데이터 파싱 실패:", error);
          localStorage.removeItem(today);
        }
      }

      if (!safeData) {
        setIsPending(false);
        return;
      }

      setIsPending(true);
      try {
        const data = await translate();

        if (
          data &&
          data[0] &&
          data[0].translations &&
          data[0].translations[0]
        ) {
          const translatedType =
            BIBLE_BOOKS[safeData.bookType as KoreanBibleBook] ||
            safeData.bookType;
          const translatedJangJul = safeData.julTextParts[1] || "";
          const translatedContent = data[0].translations[0].text || "";

          localStorage.setItem(
            today,
            JSON.stringify({
              type: translatedType,
              content: translatedContent,
              jangJul: translatedJangJul,
            })
          );

          setIsSuccess(true);
        } else {
          console.error("번역 응답 데이터 형식이 올바르지 않습니다:", data);
        }
        setIsPending(false);
      } catch (error) {
        console.error("번역 실패:", error);
        setIsPending(false);
      }
    };

    loadTodaysBible();
  }, [safeData?.julIndex]);

  return {
    type,
    content,
    jangJul,
    isPending,
    isSuccess,
  };
}
