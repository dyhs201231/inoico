"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

import Listening from "../../main/listening";
import Logo from "../../main/logo";

import useIdentify from "@/app/hooks/mutations/use-identify";
import useDarkMode from "@/app/hooks/use-darkmode";

export default function NoResult({ type }: { type: string }) {
  const router = useRouter();

  const { isDarkMode } = useDarkMode();
  const { startRecording, isLoading } = useIdentify();

  const handleAgain = async () => {
    if (type === "audio") {
      await startRecording();
    } else {
      router.push("/");
    }
  };
  return (
    <div className="col center gap-10">
      <Logo />

      {isLoading ? (
        <Listening />
      ) : (
        <>
          <Image
            src={
              isDarkMode
                ? "/images/dark_ver_search_no_result.svg"
                : "/images/search_no_result.svg"
            }
            alt="search no result"
            width={300}
            height={100}
          />

          <section className="row center gap-10">
            <button>
              <Image
                src={
                  isDarkMode ? "/images/dark_ver_back.svg" : "/images/back.svg"
                }
                alt="search no result"
                width={61}
                height={24}
                onClick={() => router.push("/")}
              />
            </button>

            <button>
              <Image
                src={
                  isDarkMode
                    ? "/images/dark_ver_again.svg"
                    : "/images/again.svg"
                }
                alt="search no result"
                width={54}
                height={18}
                className="mt-2"
                onClick={handleAgain}
              />
            </button>
          </section>
        </>
      )}
    </div>
  );
}
