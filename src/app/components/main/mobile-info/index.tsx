import { useResolvedTheme } from "@/app/hooks/use-resolved-theme";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export default function MobileInfo() {
  const [isClicked, setIsClicked] = useState(false);
  const componentRef = useRef<HTMLButtonElement>(null);
  const { isDark, mounted } = useResolvedTheme();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        componentRef.current &&
        !componentRef.current.contains(event.target as Node)
      ) {
        setIsClicked(false);
      }
    };

    if (isClicked) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isClicked]);

  if (!mounted) {
    return null;
  }

  return (
    <div className="absolute right-0 bottom-0 h-fit w-fit p-3 select-none lg:hidden">
      <div className="col items-end">
        {isClicked && (
          <div
            className="center flex h-[60px] w-[250px]"
            style={{
              backgroundImage: `url(${
                isDark
                  ? "/images/dark_ver_mobile_tooltip.svg"
                  : "/images/mobile_tooltip.svg"
              })`,
              backgroundSize: "contain",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          >
            <div
              className={`h-5 text-xl leading-3 font-semibold ${isDark ? "text-black" : "text-white"}`}
            >
              Search for a song or artist.
            </div>
          </div>
        )}

        <button
          ref={componentRef}
          onClick={() => setIsClicked(!isClicked)}
          className="relative h-10 w-10 cursor-pointer overflow-visible max-md:h-8 max-md:w-8"
        >
          <Image
            src={
              isDark ? "/icons/dark_ver_info_mark.svg" : "/icons/info_mark.svg"
            }
            alt="info mark"
            fill
          />
        </button>
      </div>
    </div>
  );
}
