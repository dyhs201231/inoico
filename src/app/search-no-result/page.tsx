"use client";

import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import Listening from "../components/main/listening";
import Logo from "../components/main/logo";
import useIdentify from "../hooks/mutations/use-identify";
import useDarkMode from "../hooks/use-darkmode";

export default function SearchNoResultPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const type = searchParams.get("type");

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
    <div className="col center h-screen w-full">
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
                    isDarkMode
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
    </div>
  );
}
