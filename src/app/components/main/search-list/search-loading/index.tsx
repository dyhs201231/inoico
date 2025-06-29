import Image from "next/image";

export default function SearchLoading({
  isLoading,
  debouncedSearchValue,
}: {
  isLoading: boolean;
  debouncedSearchValue: string;
}) {
  return (
    isLoading &&
    debouncedSearchValue.length > 0 && (
      <div className="row center relative h-full gap-5">
        <Image
          src="/images/note4.png"
          alt="note"
          width={30}
          height={10}
          className="animate-pulse-fade absolute -translate-y-8 transform"
          style={{ animationDelay: "0.9s" }}
        />

        <Image
          src="/images/note3.png"
          alt="note"
          width={30}
          height={10}
          className="animate-pulse-fade absolute translate-x-8 transform"
          style={{ animationDelay: "0.6s" }}
        />

        <Image
          src="/images/note2.png"
          alt="note"
          width={18}
          height={9}
          className="animate-pulse-fade absolute translate-y-8 transform"
          style={{ animationDelay: "0.3s" }}
        />

        <Image
          src="/images/note1.png"
          alt="note"
          width={12}
          height={9}
          className="animate-pulse-fade absolute -translate-x-8 transform"
          style={{ animationDelay: "0s" }}
        />
      </div>
    )
  );
}
