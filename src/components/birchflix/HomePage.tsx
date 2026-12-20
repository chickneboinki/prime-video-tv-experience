import { useEffect, useState } from "react";
import { Hero } from "./Hero";
import { MediaRow } from "./MediaRow";
import {
  getAiringToday,
  getNowPlaying,
  getPopular,
  getTopRated,
  getTrending,
  type MediaType,
  type TmdbItem,
} from "@/lib/tmdb";
import type { Route } from "./navigate";

interface Props {
  onNavigate: (r: Route) => void;
}

export function HomePage({ onNavigate }: Props) {
  const [trending, setTrending] = useState<TmdbItem[]>([]);
  const [movies, setMovies] = useState<TmdbItem[]>([]);
  const [tv, setTv] = useState<TmdbItem[]>([]);
  const [topMovies, setTopMovies] = useState<TmdbItem[]>([]);
  const [nowPlaying, setNowPlaying] = useState<TmdbItem[]>([]);
  const [airing, setAiring] = useState<TmdbItem[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [t, m, s, tm, np, at] = await Promise.all([
          getTrending("all", "week"),
          getPopular("movie"),
          getPopular("tv"),
          getTopRated("movie"),
          getNowPlaying(),
          getAiringToday(),
        ]);
        if (cancelled) return;
        setTrending(t.results.filter((x) => x.media_type !== "person"));
        setMovies(m.results);
        setTv(s.results);
        setTopMovies(tm.results);
        setNowPlaying(np.results);
        setAiring(at.results);
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : "Failed to load");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const open = (type: MediaType, id: number) => onNavigate({ name: "detail", type, id });
  const hero = trending[0];

  return (
    <div>
      {error && (
        <div className="mx-4 mt-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          {error}
        </div>
      )}
      {hero && (
        <Hero
          item={hero}
          type={hero.media_type === "tv" ? "tv" : "movie"}
          onPlay={() =>
            onNavigate({
              name: "watch",
              type: hero.media_type === "tv" ? "tv" : "movie",
              id: hero.id,
              season: 1,
              episode: 1,
            })
          }
          onInfo={() => open(hero.media_type === "tv" ? "tv" : "movie", hero.id)}
        />
      )}
      <MediaRow title="Trending this week" items={trending} onOpen={open} />
      <MediaRow title="Popular movies" items={movies} type="movie" onOpen={open} />
      <MediaRow title="Popular TV" items={tv} type="tv" onOpen={open} />
      <MediaRow title="Now in theaters" items={nowPlaying} type="movie" onOpen={open} />
      <MediaRow title="Top rated movies" items={topMovies} type="movie" onOpen={open} />
      <MediaRow title="Airing today" items={airing} type="tv" onOpen={open} />
    </div>
  );
}
