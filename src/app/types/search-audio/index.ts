export interface SongInfo {
  title: string;
  artist: string;
}

export interface IdentifyResponse {
  title: string;
  artists: Array<{ name: string }>;
}