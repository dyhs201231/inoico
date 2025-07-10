import { CoffeeMatchProps } from "@/app/types/result";
import Image from "next/image";

export default function CoffeeMatch({
  matchedCoffee,
}: {
  matchedCoffee: CoffeeMatchProps;
}) {
  return (
    <div className="col center">
      {/* 커피 이미지 */}
      <div className="relative h-[200px] w-[200px]">
        <Image
          src={matchedCoffee.image}
          alt="matched coffee"
          fill
          className="object-contain"
        />
      </div>

      {/* 커피 이름 */}
      <div className="text-3xl">{matchedCoffee.name}</div>
    </div>
  );
}
