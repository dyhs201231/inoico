import { CoffeeMatchProps } from "@/app/types/result";
import Image from "next/image";

export default function CoffeeMatch({
  matchedCoffee,
}: {
  matchedCoffee: CoffeeMatchProps;
}) {
  return (
    <div className="col center">
      <div className="relative h-[200px] w-[200px]">
        <Image
          src={matchedCoffee.image}
          alt="matched coffee"
          fill
          className="object-contain"
        />
      </div>

      <div className="text-3xl text-black">{matchedCoffee.name}</div>
    </div>
  );
}
