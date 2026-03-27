"use client";

import Image from "next/image";

const KakaoShare = ({
  title,
  artist,
  imageUrl,
  iconOnly = true,
}: {
  title: string;
  artist: string;
  imageUrl: string;
  iconOnly?: boolean;
}) => {
  const handleShareKakao = async () => {
    const resolvedImageUrl = imageUrl.startsWith("/")
      ? new URL(imageUrl, window.location.origin).toString()
      : imageUrl;

    window.Kakao.Share.sendDefault({
      objectType: "feed",
      content: {
        title: "inoico - 이 노래 이 커피",
        description: `${title} - ${artist}`,
        imageUrl: resolvedImageUrl,
        link: {
          mobileWebUrl: window.location.href,
          webUrl: window.location.href,
        },
      },
      buttons: [
        {
          title: "inoico에서 커피 매칭하기",
          link: {
            mobileWebUrl: window.location.href,
            webUrl: window.location.href,
          },
        },
      ],
    });
  };

  return (
    <button
      className={`row center absolute right-0 bottom-0 ml-auto cursor-pointer gap-0.5 rounded-full border border-black bg-white text-sm font-bold text-black duration-300 ${
        iconOnly ? "p-1" : "py-1 pr-3 pl-2"
      }`}
      onClick={handleShareKakao}
    >
      <Image src="/icons/kakao.png" alt="kakao-share" width={20} height={20} />
      <>{!iconOnly && "Share on KakaoTalk"}</>
    </button>
  );
};

export default KakaoShare;
