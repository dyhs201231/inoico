"use client";

import useGetBibleByEnglish from "@/app/hooks/mutations/use-get-bible-by-english";

export default function Footer() {
  const { type, content, jangJul, isPending, isSuccess } =
    useGetBibleByEnglish();

  return (
    <div className="col center h-[100px] border-t border-black bg-transparent text-lg font-bold dark:border-white">
      <div>
        Copyright &copy; {new Date().getFullYear()} inoico All Rights Reserved.
      </div>

      <div className="col center h-14">
        {isSuccess && (
          <>
            <div>{content}</div>

            <div>
              {type} {jangJul}
            </div>
          </>
        )}

        {isPending && (
          <div className="col center gap-4">
            <div className="h-2 w-[500px] animate-pulse rounded bg-gray-500" />

            <div className="h-2 w-[100px] animate-pulse rounded bg-gray-500" />
          </div>
        )}
      </div>
    </div>
  );
}
