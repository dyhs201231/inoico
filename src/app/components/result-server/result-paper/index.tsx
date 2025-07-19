import Image from "next/image";

export default function ResultPaper({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="row center h-screen w-full min-w-0 px-5 max-md:h-[calc(100dvh-100px)]">
      <div
        className="relative h-fit w-full max-w-[600px] p-5 pt-7 max-md:h-[600px] max-md:pt-12"
        style={{
          backgroundImage: "url(/images/search_result_rect.png)",
          backgroundSize: "100% 100%",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <div className="row center relative h-12 w-12 max-lg:h-10 max-lg:w-10 max-md:h-8 max-md:w-8">
            <Image src="/images/nail.png" alt="nail" fill />
          </div>
        </div>

        <div className="col relative h-full gap-5 overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  );
}
