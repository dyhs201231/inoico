import { COFFEE_LIST } from "../constants/coffee-list";
import { SongInfoProps } from "../types/result";

export const coffeeMatching = (song: SongInfoProps) => {
  let dateNum = song.release_date_components
    ? song.release_date_components.year +
      song.release_date_components.month +
      song.release_date_components.day
    : 0;    

    if (!dateNum) {
      const today = new Date();

      dateNum = today.getFullYear() + today.getMonth() + 1 + today.getDate();
    }

  const artistNum = song.artist_names.length;
  const titleNum = song.title.length;

  const coffeeNum = (dateNum + artistNum + titleNum) % COFFEE_LIST.length;

  return COFFEE_LIST[coffeeNum];
};
