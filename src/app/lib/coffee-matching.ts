import { COFFEE_LIST } from "../constants/coffee-list";
import { SongInfoProps } from "../types/result";

export const coffeeMatching = (song: SongInfoProps) => {
  const dateNum =
    song.release_date_components.year +
    song.release_date_components.month +
    song.release_date_components.day;

  const artistNum = song.artist_names.length;

  const titleNum = song.title.length;

  const coffeeNum = (dateNum + artistNum + titleNum) % COFFEE_LIST.length;

  return COFFEE_LIST[coffeeNum];
};
