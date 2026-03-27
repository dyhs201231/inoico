export interface SongInfo {
  title: string;
  artist: string;
  release_date?: string;
  isrc?: string;
}

export interface IdentifyResponse {
  title: string;
  artists: Array<{ name: string }>;
  release_date?: string;
  isrc?: string;
}
