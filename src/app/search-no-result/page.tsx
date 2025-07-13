import Image from "next/image";
import Link from "next/link";
import Logo from "../components/main/logo";

export default function SearchNoResultPage() {
  return (
    <div className="col center h-screen w-full min-w-0 pt-[100px]">
      <Link className="col center gap-10" href="/">
        <Logo />

        <Image
          src="/images/search_no_result.png"
          alt="search no result"
          width={300}
          height={100}
        />
      </Link>
    </div>
  );
}
