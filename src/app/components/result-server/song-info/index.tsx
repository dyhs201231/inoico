import { SongInfoProps } from "@/app/types/result";
import Image from "next/image";

export default function SongInfo({ songData }: { songData: SongInfoProps }) {
  return (
    <div className="row h-fit w-full justify-around max-md:flex-col max-md:items-center max-md:gap-2">
      {/* 앨범 이미지 */}
      <div className="row center relative h-[200px] w-[200px]">
        <Image src={songData.song_art_image_url} alt="song art" fill />
      </div>

      {/* 노래 정보 */}
      <div className="col w-1/2 justify-center gap-2 text-3xl max-md:w-fit">
        <div className="font-bold">{songData.title}</div>

        <div className="">아티스트 {songData.artist_names}</div>

        <div className="">
          발매일 {songData.release_date_components.year}.
          {songData.release_date_components.month < 10 && "0"}
          {songData.release_date_components.month}.
          {songData.release_date_components.day}.
        </div>
      </div>
    </div>
  );
}
