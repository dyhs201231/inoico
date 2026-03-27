export interface ResultProps {
  title: string | null;
  artist: string | null;
}

export interface SongInfoProps {
  title: string;
  artist_names: string;
  song_art_image_url: string;
  release_date_components:
    | {
        year: number;
        month: number;
        day: number;
      }
    | null;
  release_date?: string;
}

export interface CoffeeMatchProps {
  name: string;
  image: string;
}
