import { COFFEE_LIST } from "../constants/coffee-list";

export const coffeeMatching = (song: any) => {
  const dateNum =
    song.release_date_components.year +
    song.release_date_components.month +
    song.release_date_components.day;

  const artistNum = song.artist_names.length;

  const titleNum = song.title.length;

  const coffeeNum = (dateNum + artistNum + titleNum) % 20;

  return COFFEE_LIST[coffeeNum];
};
