import "server-only";

import axios from "axios";

import { SongInfoProps } from "@/app/types/result";
import { SearchResult } from "@/app/types/search";
import {
  CachedSpotifyToken,
  GetSpotifySongInfoParams,
  SpotifyAccessTokenResponse,
  SpotifySearchResponse,
  SpotifyTrack,
} from "@/app/types/spotify";

const SPOTIFY_ACCOUNTS_URL = "https://accounts.spotify.com/api/token";
const SPOTIFY_API_URL = "https://api.spotify.com/v1";
const DEFAULT_SONG_ART_URL = "/inoico.png";
const TOKEN_BUFFER_MS = 60 * 1000;
const BLOCKED_TITLE_VARIANTS = [
  "live",
  "acoustic",
  "instrumental",
  "karaoke",
  "remix",
  "mix",
  "sped up",
  "slowed",
  "demo",
];
const SAFE_TITLE_SUFFIXES = [
  "remaster",
  "remastered",
  "mono",
  "stereo",
  "edit",
  "single version",
  "album version",
  "explicit",
  "clean",
];

let cachedSpotifyToken: CachedSpotifyToken | null = null;

// Spotify Client Credentials 인증에 필요한 id/secret을 준비한다.
// 모든 Spotify API 호출 전에 토큰 발급 단계에서 사용된다.
function getSpotifyCredentials() {
  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    throw new Error("Spotify credentials are not configured.");
  }

  return { clientId, clientSecret };
}

// Spotify access token을 캐시와 함께 관리한다.
// `spotifyGet`이 실제 API를 호출하기 전에 항상 이 함수를 거친다.
async function getSpotifyAccessToken() {
  if (
    cachedSpotifyToken &&
    cachedSpotifyToken.expiresAt - TOKEN_BUFFER_MS > Date.now()
  ) {
    return cachedSpotifyToken.accessToken;
  }

  const { clientId, clientSecret } = getSpotifyCredentials();
  const credentials = Buffer.from(`${clientId}:${clientSecret}`).toString(
    "base64"
  );

  const response = await axios.post<SpotifyAccessTokenResponse>(
    SPOTIFY_ACCOUNTS_URL,
    new URLSearchParams({
      grant_type: "client_credentials",
    }).toString(),
    {
      headers: {
        Authorization: `Basic ${credentials}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
    }
  );

  cachedSpotifyToken = {
    accessToken: response.data.access_token,
    expiresAt: Date.now() + response.data.expires_in * 1000,
  };

  return cachedSpotifyToken.accessToken;
}

// Spotify Web API GET 요청 공통 래퍼다.
// 인증 헤더를 붙이고, search/track 조회 함수들이 공통으로 사용한다.
async function spotifyGet<T>(
  path: string,
  params?: Record<string, string | number | undefined>
) {
  const accessToken = await getSpotifyAccessToken();

  const response = await axios.get<T>(`${SPOTIFY_API_URL}${path}`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    params,
  });

  return response.data;
}

// 제목/아티스트 비교 전에 문자열을 느슨하게 맞추기 위한 정규화 함수다.
// 대소문자, 괄호 표기, 특수문자 차이를 줄여 매칭 정확도를 높일 때 사용한다.
function normalizeText(value: string) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\([^)]*\)|\[[^\]]*\]/g, " ")
    .replace(/[’']/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9가-힣\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// 아티스트명 비교용 정규화 함수다.
// `feat.` 같은 부가 표기를 제거한 뒤 `normalizeText`에 넘긴다.
function normalizeArtistName(value: string) {
  return normalizeText(
    value.replace(/\b(feat|ft|featuring)\.?\b.*$/i, "").trim()
  );
}

// "A, B & C" 형태의 artist 문자열을 비교 가능한 배열로 만든다.
// title+artist fallback 매칭에서 요청 아티스트 후보를 풀어낼 때 사용한다.
function normalizeArtistList(value: string) {
  return value
    .split(/,|&| x | and /i)
    .map(artist => normalizeArtistName(artist))
    .filter(Boolean);
}

// 제목 비교 시 무시해도 되는 안전한 접미어(remaster 등)는 걷어내고
// 실질적인 곡명만 남긴다. fallback 매칭 점수 계산에 사용한다.
function getCoreTitle(value: string) {
  const normalized = normalizeText(value);
  const [baseTitle, ...suffixParts] = normalized.split(" - ");
  const suffix = suffixParts.join(" - ").trim();

  if (
    suffix &&
    SAFE_TITLE_SUFFIXES.some(keyword => suffix.includes(keyword)) &&
    !BLOCKED_TITLE_VARIANTS.some(keyword => suffix.includes(keyword))
  ) {
    return baseTitle.trim();
  }

  return normalized;
}

// 라이브/리믹스처럼 원곡과 다른 변형 버전인지 판별한다.
// 잘못된 곡을 보여주지 않기 위해 fallback 매칭에서 감점할 때 사용한다.
function hasBlockedVariant(value: string) {
  const normalized = normalizeText(value);
  return BLOCKED_TITLE_VARIANTS.some(keyword => normalized.includes(keyword));
}

// Spotify 앨범 이미지가 없을 때 기본 이미지를 반환한다.
// 검색 리스트 썸네일과 결과 페이지 커버 이미지를 만들 때 사용한다.
function getTrackImageUrl(track: SpotifyTrack) {
  return track.album.images[0]?.url || DEFAULT_SONG_ART_URL;
}

// `YYYY-MM-DD` 형태 release date를 화면이 쓰는 구조로 변환한다.
// day까지 없는 날짜는 현재 UI 계약에 맞지 않아 null로 처리한다.
function parseReleaseDateComponents(releaseDate?: string) {
  if (!releaseDate) {
    return null;
  }

  const [year, month, day] = releaseDate.split("-").map(Number);

  if (!year || !month || !day) {
    return null;
  }

  return { year, month, day };
}

// 원본 식별 결과에 한글이 포함되어 있는지 확인한다.
// 한국곡은 Spotify 로마자 표기 대신 ACRCloud 원문을 우선 노출할 때 사용한다.
function hasHangul(value?: string) {
  return !!value && /[가-힣]/.test(value);
}

// Spotify track 객체를 검색 리스트 UI가 이미 기대하는 shape로 바꾼다.
// `/api/search` 응답에서 기존 구조를 유지하기 위해 사용한다.
function mapSpotifyTrackToSearchResult(track: SpotifyTrack): SearchResult {
  return {
    result: {
      title: track.name,
      artist_names: track.artists.map(artist => artist.name).join(", "),
      song_art_image_thumbnail_url: getTrackImageUrl(track),
      spotify_id: track.id,
      isrc: track.external_ids?.isrc,
    },
  };
}

// Spotify track 객체를 결과 페이지 UI가 기대하는 상세 shape로 바꾼다.
// 커버, 발매일, 아티스트명을 화면 계약에 맞게 정리할 때 사용한다.
function mapSpotifyTrackToSongInfo(
  track: SpotifyTrack,
  fallbackReleaseDate?: string
): SongInfoProps {
  const releaseDateComponents =
    parseReleaseDateComponents(track.album.release_date) ||
    parseReleaseDateComponents(fallbackReleaseDate);

  return {
    title: track.name,
    artist_names: track.artists.map(artist => artist.name).join(", "),
    song_art_image_url: getTrackImageUrl(track),
    release_date_components: releaseDateComponents,
  };
}

// title+artist fallback 검색 결과 후보에 점수를 매긴다.
// 제목 일치, 아티스트 일치, 변형 버전 여부를 기반으로 신뢰도를 계산한다.
function scoreTrackMatch(track: SpotifyTrack, title: string, artist: string) {
  const requestedTitle = getCoreTitle(title);
  const candidateTitle = getCoreTitle(track.name);
  const requestedArtists = normalizeArtistList(artist);
  const candidateArtists = track.artists.map(({ name }) =>
    normalizeArtistName(name)
  );

  let titleScore = 0;
  if (candidateTitle === requestedTitle) {
    titleScore = 3;
  } else if (
    candidateTitle.includes(requestedTitle) ||
    requestedTitle.includes(candidateTitle)
  ) {
    titleScore = 1;
  }

  let artistScore = 0;
  if (
    requestedArtists.some(requestedArtist =>
      candidateArtists.includes(requestedArtist)
    )
  ) {
    artistScore = 2;
  } else if (
    requestedArtists.some(requestedArtist =>
      candidateArtists.some(
        candidateArtist =>
          candidateArtist.includes(requestedArtist) ||
          requestedArtist.includes(candidateArtist)
      )
    )
  ) {
    artistScore = 1;
  }

  const penalty =
    hasBlockedVariant(track.name) && !hasBlockedVariant(title) ? 2 : 0;

  return {
    track,
    titleScore,
    artistScore,
    totalScore: titleScore + artistScore - penalty,
  };
}

// Spotify Search API로 track 목록을 조회하는 저수준 함수다.
// 검색 리스트와 상세 fallback 매칭에서 공통으로 사용한다.
async function searchSpotifyTracks(query: string, limit = 10) {
  const response = await spotifyGet<SpotifySearchResponse>("/search", {
    q: query,
    type: "track",
    limit,
  });

  return response.tracks.items;
}

// 이미 알고 있는 Spotify track id로 상세 정보를 바로 가져온다.
// 검색 리스트에서 곡을 클릭한 뒤 결과 페이지에 진입했을 때 우선 사용된다.
async function getSpotifyTrackById(spotifyId: string) {
  try {
    return await spotifyGet<SpotifyTrack>(`/tracks/${spotifyId}`);
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      return null;
    }

    throw error;
  }
}

// ACRCloud가 준 ISRC로 Spotify track을 찾는다.
// 음성 인식 결과 페이지에서 가장 신뢰도 높은 조회 경로로 사용된다.
async function getSpotifyTrackByIsrc(isrc: string) {
  const normalizedIsrc = isrc.trim().toUpperCase();

  if (!normalizedIsrc) {
    return null;
  }

  const tracks = await searchSpotifyTracks(`isrc:${normalizedIsrc}`, 5);

  return (
    tracks.find(
      track => track.external_ids?.isrc?.toUpperCase() === normalizedIsrc
    ) || null
  );
}

// title+artist 조합으로만 Spotify 후보를 찾고, 충분히 확실할 때만 채택한다.
// isrc나 spotify id가 없을 때 마지막 fallback 경로로 사용된다.
async function getStrictSpotifyTrackByTitleAndArtist(
  title: string,
  artist: string
) {
  const structuredQuery = `track:${title} artist:${artist}`;
  const tracks = await searchSpotifyTracks(structuredQuery, 10);
  const rankedTracks = tracks
    .map(track => scoreTrackMatch(track, title, artist))
    .sort(
      (firstTrack, secondTrack) =>
        secondTrack.totalScore - firstTrack.totalScore
    );

  const bestTrack = rankedTracks[0];
  const secondTrack = rankedTracks[1];

  if (!bestTrack) {
    return null;
  }

  const isConfidentMatch =
    bestTrack.titleScore >= 3 &&
    bestTrack.artistScore >= 1 &&
    bestTrack.totalScore >= 4;
  const isUnambiguous =
    !secondTrack || bestTrack.totalScore > secondTrack.totalScore;

  if (!isConfidentMatch || !isUnambiguous) {
    return null;
  }

  return bestTrack.track;
}

// 일반 텍스트 검색 결과를 기존 검색 리스트 shape로 반환한다.
// `/api/search`에서 호출하는 검색 엔트리 함수다.
export async function getSpotifySearchResults(
  query: string
): Promise<SearchResult[]> {
  const trimmedQuery = query.trim();

  if (!trimmedQuery) {
    return [];
  }

  const tracks = await searchSpotifyTracks(trimmedQuery, 10);
  const seenTrackIds = new Set<string>();

  return tracks
    .filter(track => {
      if (seenTrackIds.has(track.id)) {
        return false;
      }

      seenTrackIds.add(track.id);
      return true;
    })
    .map(mapSpotifyTrackToSearchResult);
}

// 결과 페이지용 최종 상세 조회 함수다.
// `spotifyId -> isrc -> title+artist` 순으로 조회하고,
// 한국어 원문이 있으면 표시값은 ACRCloud 값을 우선 유지한다.
export async function getSpotifySongInfo({
  title,
  artist,
  spotifyId,
  isrc,
  releaseDate,
}: GetSpotifySongInfoParams): Promise<SongInfoProps | null> {
  let track: SpotifyTrack | null = null;

  if (spotifyId) {
    track = await getSpotifyTrackById(spotifyId);
  }

  if (!track && isrc) {
    track = await getSpotifyTrackByIsrc(isrc);
  }

  if (!track && title && artist) {
    track = await getStrictSpotifyTrackByTitleAndArtist(title, artist);
  }

  if (!track) {
    return null;
  }

  const songInfo = mapSpotifyTrackToSongInfo(track, releaseDate);

  if (hasHangul(title)) {
    songInfo.title = title!;
  }

  if (hasHangul(artist)) {
    songInfo.artist_names = artist!;
  }

  return songInfo;
}
