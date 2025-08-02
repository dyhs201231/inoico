import { CoffeeMatchProps } from "@/app/types/result";
import Image from "next/image";

export default function CoffeeMatch({
  matchedCoffee,
}: {
  matchedCoffee: CoffeeMatchProps;
}) {
  return (
    <div className="col center">
      <div className="relative h-[200px] w-[200px] max-lg:h-[150px] max-lg:w-[150px] max-md:h-[100px] max-md:w-[100px]">
        <Image
          src={matchedCoffee.image}
          alt="matched coffee"
          fill
          className="object-contain"
        />
      </div>

      <div className="bg-amber-300 px-2 text-3xl font-semibold tracking-wide text-black">
        {matchedCoffee.name}
      </div>
    </div>
  );
}
