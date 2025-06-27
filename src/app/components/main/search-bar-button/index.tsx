import Image from "next/image";

export default function SearchBarButton({
  src,
  width,
  height,
  onClick,
}: {
  src: string;
  width: number;
  height: number;
  onClick: () => void;
}) {
  return (
    <button className="pointer-events-auto cursor-pointer" onClick={onClick}>
      <Image src={src} alt="search bar button" width={width} height={height} />
    </button>
  );
}
