import { TMDB_IMG } from "@/config";
import { tmdbRequest } from "./tmdb.functions";

export type MediaType = "movie" | "tv";

export interface TmdbItem {
  id: number;
  title?: string;
  name?: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date?: string;
  first_air_date?: string;
  vote_average: number;
  media_type?: MediaType | "person";
  genre_ids?: number[];
}

export interface TmdbDetail extends TmdbItem {
  runtime?: number;
  episode_run_time?: number[];
  genres?: { id: number; name: string }[];
  number_of_seasons?: number;
  number_of_episodes?: number;
  seasons?: {
    season_number: number;
    episode_count: number;
    name: string;
    poster_path: string | null;
  }[];
  credits?: {
    cast: { id: number; name: string; character: string; profile_path: string | null }[];
  };
  videos?: {
    results: { key: string; site: string; type: string; name: string }[];
  };
  similar?: { results: TmdbItem[] };
  recommendations?: { results: TmdbItem[] };
}

export interface TmdbEpisode {
  id: number;
  name: string;
  overview: string;
  still_path: string | null;
  episode_number: number;
  season_number: number;
  runtime?: number;
  air_date?: string;
}

async function tmdb<T>(path: string, params: Record<string, string | number> = {}): Promise<T> {
  // The TMDB key stays on the server; the browser only asks for a path.
  const text = await tmdbRequest({ data: { path, params } });
  return JSON.parse(text) as T;
}

export function imgUrl(path: string | null | undefined, size: "w342" | "w500" | "w780" | "w1280" | "original" = "w500") {
  if (!path) return null;
  return `${TMDB_IMG}/${size}${path}`;
}

export function mediaTitle(item: { title?: string; name?: string }) {
  return item.title || item.name || "Untitled";
}

export function mediaYear(item: { release_date?: string; first_air_date?: string }) {
  const d = item.release_date || item.first_air_date || "";
  return d.slice(0, 4) || "";
}

export const getTrending = (type: "all" | MediaType = "all", window: "day" | "week" = "week") =>
  tmdb<{ results: TmdbItem[] }>(`/trending/${type}/${window}`);

export const getPopular = (type: MediaType, page = 1) =>
  tmdb<{ results: TmdbItem[] }>(`/${type}/popular`, { page });

export const getTopRated = (type: MediaType, page = 1) =>
  tmdb<{ results: TmdbItem[] }>(`/${type}/top_rated`, { page });

export const getNowPlaying = (page = 1) =>
  tmdb<{ results: TmdbItem[] }>("/movie/now_playing", { page });

export const getAiringToday = (page = 1) =>
  tmdb<{ results: TmdbItem[] }>("/tv/airing_today", { page });

export const searchMulti = (query: string, page = 1) =>
  tmdb<{ results: TmdbItem[] }>("/search/multi", { query, page, include_adult: "false" });

export const getDetail = (type: MediaType, id: number) =>
  tmdb<TmdbDetail>(`/${type}/${id}`, {
    append_to_response: "credits,videos,similar,recommendations",
  });

export const getSeason = (tvId: number, season: number) =>
  tmdb<{ episodes: TmdbEpisode[]; name: string; season_number: number }>(
    `/tv/${tvId}/season/${season}`,
  );

export const getGenres = (type: MediaType) =>
  tmdb<{ genres: { id: number; name: string }[] }>(`/genre/${type}/list`);

export const discover = (
  type: MediaType,
  opts: { genre?: number; page?: number; sort?: string } = {},
) =>
  tmdb<{ results: TmdbItem[] }>(`/discover/${type}`, {
    page: opts.page ?? 1,
    with_genres: opts.genre ?? "",
    sort_by: opts.sort ?? "popularity.desc",
  });
