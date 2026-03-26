export interface SearchResult {
  result: {
    title: string;
    artist_names: string;
    song_art_image_thumbnail_url: string;
    spotify_id?: string;
    isrc?: string;
  };
}

export interface SearchResultUrlParams {
  title: string;
  artist: string;
  spotifyId?: string;
  isrc?: string;
  releaseDate?: string;
}

export interface SearchResultPageParams {
  title?: string;
  artist?: string;
  spotify_id?: string;
  isrc?: string;
  release_date?: string;
}
