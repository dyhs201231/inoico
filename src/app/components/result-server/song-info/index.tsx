import { SongInfoProps } from "@/app/types/result";
import Image from "next/image";

export default function SongInfo({ songData }: { songData: SongInfoProps }) {
  return (
    <div className="row h-fit w-full justify-around pb-7 text-black max-md:flex-col max-md:items-center max-md:gap-2">
      <div className="row center relative h-[130px] w-[130px]">
        <Image src={songData.song_art_image_url} alt="song art" fill />
      </div>

      <div className="col w-1/2 justify-center gap-2 text-2xl max-md:w-fit">
        <div className="font-bold">{songData.title}</div>

        <div className="row gap-2">
          <div className="w-[65px] max-lg:w-[50px]">artist</div>

          <div className="">{songData.artist_names}</div>
        </div>

        {songData.release_date_components && (
          <div className="row gap-2">
            <div className="w-[65px] max-lg:w-[50px]">release</div>

            <div className="">
              {songData.release_date_components.year}.
              {songData.release_date_components.month < 10 && "0"}
              {songData.release_date_components.month}.
              {songData.release_date_components.day}.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
