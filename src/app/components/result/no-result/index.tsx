"use client";

import { useTheme } from "next-themes";
import Image from "next/image";
import { useRouter } from "next/navigation";

import Listening from "../../main/listening";
import Logo from "../../main/logo";

import useIdentify from "@/app/hooks/mutations/use-identify";

export default function NoResult({ type }: { type: string }) {
  const { theme } = useTheme();
  const router = useRouter();
  const { startRecording, isLoading } = useIdentify();

  const handleAgain = async () => {
    if (type === "audio") {
      await startRecording();
    } else {
      router.push("/");
    }
  };
  return (
    <div className="col center gap-10 max-lg:gap-7 max-md:gap-5 max-sm:gap-3">
      <Logo />

      {isLoading ? (
        <Listening />
      ) : (
        <>
          <Image
            className="max-lg:w-[200px] max-md:w-[150px] max-sm:w-[130px]"
            src={
              theme === "dark"
                ? "/images/dark_ver_search_no_result.svg"
                : "/images/search_no_result.svg"
            }
            alt="search no result"
            width={300}
            height={100}
          />

          <section className="row center gap-10 max-lg:gap-5 max-md:gap-3 max-sm:gap-2">
            <button>
              <Image
                className="max-lg:w-[50px] max-md:w-[40px] max-sm:w-[30px]"
                src={
                  theme === "dark"
                    ? "/images/dark_ver_back.svg"
                    : "/images/back.svg"
                }
                alt="search no result"
                width={61}
                height={24}
                onClick={() => router.push("/")}
              />
            </button>

            <button>
              <Image
                className="max-lg:w-[50px] max-md:w-[40px] max-sm:w-[30px]"
                src={
                  theme === "dark"
                    ? "/images/dark_ver_again.svg"
                    : "/images/again.svg"
                }
                alt="search no result"
                width={54}
                height={18}
                onClick={handleAgain}
              />
            </button>
          </section>
        </>
      )}
    </div>
  );
}
