import Image from "next/image";

export default function SearchBarButton({
  type,
  src,
  width,
  height,
  onClick,
}: {
  type?: "submit" | "button";
  src: string;
  width: number;
  height: number;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}) {
  return (
    <button type={type} className="cursor-pointer" onClick={onClick}>
      <Image src={src} alt="search bar button" width={width} height={height} />
    </button>
  );
}
