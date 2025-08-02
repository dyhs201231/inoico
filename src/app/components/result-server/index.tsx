import { coffeeMatching } from "@/app/lib/coffee-matching";
import { SongInfoProps } from "@/app/types/result";
import KakaoShare from "../kakao-share";
import CoffeeMatch from "./coffee-match";
import Matching from "./matching";
import ResultPaper from "./result-paper";
import SongInfo from "./song-info";

export default function ResultServer({ song }: { song: SongInfoProps }) {
  return (
    <>
      <Matching />

      <ResultPaper>
        <CoffeeMatch matchedCoffee={coffeeMatching(song)} />
        <SongInfo songData={song} />
        <KakaoShare
          title={song.title}
          artist={song.artist_names}
          imageUrl={song.song_art_image_url}
          iconOnly={true}
        />
      </ResultPaper>
    </>
  );
}
