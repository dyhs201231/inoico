import Image from "next/image";
import { ReactNode } from "react";

export default function ResultPaper({ children }: { children: ReactNode }) {
  return (
    <div className="row center h-screen w-screen px-5 pt-[100px]">
      <div
        className="relative h-fit w-full max-w-[600px] p-5 pt-10 max-md:h-[600px] max-md:pt-12"
        style={{
          backgroundImage: "url(/images/search_result_rect.png)",
          backgroundSize: "100% 100%",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <div className="row center relative">
            <Image src="/images/nail.png" alt="nail" width={50} height={50} />
          </div>
        </div>

        <div className="col relative h-full gap-3 overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  );
}
