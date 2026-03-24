import { useTheme } from "next-themes";
import Image from "next/image";

export default function SearchLoading({
  isLoading,
  debouncedSearchValue,
}: {
  isLoading: boolean;
  debouncedSearchValue: string;
}) {
  const { theme } = useTheme();

  return (
    isLoading &&
    debouncedSearchValue.length > 0 && (
      <div className="row center relative h-full gap-5">
        <Image
          src={
            theme === "dark"
              ? "/images/dark_ver_note4.png"
              : "/images/note4.png"
          }
          alt="note"
          width={30}
          height={10}
          className="animate-pulse-fade absolute -translate-y-8 transform max-lg:-translate-y-6 max-lg:scale-75 max-md:-translate-y-4 max-md:scale-50 max-sm:-translate-y-3 max-sm:scale-40"
          style={{ animationDelay: "0.9s" }}
        />

        <Image
          src={
            theme === "dark"
              ? "/images/dark_ver_note3.png"
              : "/images/note3.png"
          }
          alt="note"
          width={30}
          height={10}
          className="animate-pulse-fade absolute translate-x-8 transform max-lg:translate-x-6 max-lg:scale-75 max-md:translate-x-4 max-md:scale-50 max-sm:translate-x-3 max-sm:scale-40"
          style={{ animationDelay: "0.6s" }}
        />

        <Image
          src={
            theme === "dark"
              ? "/images/dark_ver_note2.png"
              : "/images/note2.png"
          }
          alt="note"
          width={18}
          height={9}
          className="animate-pulse-fade absolute translate-y-8 transform max-lg:translate-y-6 max-lg:scale-75 max-md:translate-y-4 max-md:scale-50 max-sm:translate-y-3 max-sm:scale-40"
          style={{ animationDelay: "0.3s" }}
        />

        <Image
          src={
            theme === "dark"
              ? "/images/dark_ver_note1.png"
              : "/images/note1.png"
          }
          alt="note"
          width={12}
          height={9}
          className="animate-pulse-fade absolute -translate-x-8 transform max-lg:-translate-x-6 max-lg:scale-75 max-md:-translate-x-4 max-md:scale-50 max-sm:-translate-x-3 max-sm:scale-40"
          style={{ animationDelay: "0s" }}
        />
      </div>
    )
  );
}
