export interface SpotifyImage {
  url: string;
}

export interface SpotifyArtist {
  name: string;
}

export interface SpotifyAlbum {
  images: SpotifyImage[];
  release_date?: string;
  release_date_precision?: "year" | "month" | "day";
}

export interface SpotifyTrack {
  id: string;
  name: string;
  artists: SpotifyArtist[];
  album: SpotifyAlbum;
  external_ids?: {
    isrc?: string;
  };
}

export interface SpotifySearchResponse {
  tracks: {
    items: SpotifyTrack[];
  };
}

export interface SpotifyAccessTokenResponse {
  access_token: string;
  expires_in: number;
}

export interface CachedSpotifyToken {
  accessToken: string;
  expiresAt: number;
}

export interface GetSpotifySongInfoParams {
  title?: string;
  artist?: string;
  spotifyId?: string;
  isrc?: string;
  releaseDate?: string;
}
