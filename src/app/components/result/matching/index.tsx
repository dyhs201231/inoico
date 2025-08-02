import Image from "next/image";

export default function Matching() {
  return (
    <div className="row center relative h-screen w-full min-w-0">
      <div className="relative">
        <Image
          src="/images/matching.png"
          alt="loading"
          width={230}
          height={50}
        />
      </div>
    </div>
  );
}
