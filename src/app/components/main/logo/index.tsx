import Image from "next/image";

export default function Logo() {
  return <div className="relative">
    <div className="flex w-full justify-end gap-5">
      <Image
        src="/images/note4.png"
        alt="note"
        width={30}
        height={10}
        className="animate-pulse-fade absolute -top-3 right-11 -translate-y-8 transform"
        style={{ animationDelay: "2.2s" }}
      />

      <Image
        src="/images/note3.png"
        alt="note"
        width={30}
        height={10}
        className="animate-pulse-fade absolute -top-4 right-10 translate-x-8 transform"
        style={{ animationDelay: "1.7s" }}
      />

      <Image
        src="/images/note2.png"
        alt="note"
        width={18}
        height={9}
        className="animate-pulse-fade absolute -top-8 right-14 translate-y-8 transform"
        style={{ animationDelay: "1.3s" }}
      />

      <Image
        src="/images/note1.png"
        alt="note"
        width={12}
        height={9}
        className="animate-pulse-fade absolute -top-4 right-12 -translate-x-8 transform"
        style={{ animationDelay: "0s" }}
      />
    </div>

    <Image
      src="/images/main_logo.png"
      alt="main logo"
      width={430}
      height={98}
    />
  </div>;
}
