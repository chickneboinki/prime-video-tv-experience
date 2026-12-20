import { useEffect, useState } from "react";
import { ArrowLeft, Play, Star, Clock } from "lucide-react";
import {
  getDetail,
  getSeason,
  imgUrl,
  mediaTitle,
  mediaYear,
  type MediaType,
  type TmdbDetail,
  type TmdbEpisode,
} from "@/lib/tmdb";
import { MediaRow } from "./MediaRow";
import type { Route } from "./navigate";

interface Props {
  type: MediaType;
  id: number;
  onNavigate: (r: Route) => void;
}

export function DetailPage({ type, id, onNavigate }: Props) {
  const [data, setData] = useState<TmdbDetail | null>(null);
  const [season, setSeason] = useState(1);
  const [episodes, setEpisodes] = useState<TmdbEpisode[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setData(null);
    getDetail(type, id)
      .then((d) => {
        if (!cancelled) {
          setData(d);
          if (type === "tv" && d.seasons?.length) {
            const first = d.seasons.find((s) => s.season_number > 0)?.season_number ?? 1;
            setSeason(first);
          }
        }
      })
      .catch((e) => {
        if (!cancelled) setError(e instanceof Error ? e.message : "Failed");
      });
    return () => {
      cancelled = true;
    };
  }, [type, id]);

  useEffect(() => {
    if (type !== "tv") return;
    let cancelled = false;
    getSeason(id, season)
      .then((s) => {
        if (!cancelled) setEpisodes(s.episodes || []);
      })
      .catch(() => {
        if (!cancelled) setEpisodes([]);
      });
    return () => {
      cancelled = true;
    };
  }, [type, id, season]);

  if (error) {
    return (
      <div className="p-6">
        <p className="text-red-300">{error}</p>
      </div>
    );
  }
  if (!data) {
    return (
      <div className="grid min-h-[50vh] place-items-center text-muted-foreground">Loading…</div>
    );
  }

  const title = mediaTitle(data);
  const year = mediaYear(data);
  const backdrop = imgUrl(data.backdrop_path, "w1280");
  const poster = imgUrl(data.poster_path, "w500");
  const runtime =
    type === "movie"
      ? data.runtime
      : data.episode_run_time?.[0];
  const trailer = data.videos?.results?.find(
    (v) => v.site === "YouTube" && (v.type === "Trailer" || v.type === "Teaser"),
  );

  return (
    <div>
      <div className="relative min-h-[40vh] sm:min-h-[50vh]">
        {backdrop && (
          <img src={backdrop} alt="" className="absolute inset-0 h-full w-full object-cover" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/20" />
        <button
          type="button"
          onClick={() => onNavigate({ name: "home" })}
          className="absolute left-4 top-4 z-10 inline-flex items-center gap-1 rounded-lg bg-black/50 px-3 py-1.5 text-sm backdrop-blur"
        >
          <ArrowLeft className="h-4 w-4" /> Back
        </button>
      </div>

      <div className="relative z-10 mx-auto -mt-28 max-w-7xl px-4 pb-12 sm:-mt-36 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row">
          {poster && (
            <img
              src={poster}
              alt={title}
              className="mx-auto w-44 shrink-0 rounded-xl shadow-2xl ring-1 ring-border sm:mx-0 sm:w-52"
            />
          )}
          <div className="flex-1">
            <h1 className="text-3xl font-bold sm:text-4xl">{title}</h1>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              {year && <span>{year}</span>}
              {data.vote_average > 0 && (
                <span className="inline-flex items-center gap-1 text-primary">
                  <Star className="h-3.5 w-3.5 fill-primary" />
                  {data.vote_average.toFixed(1)}
                </span>
              )}
              {runtime ? (
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {runtime} min
                </span>
              ) : null}
              {data.genres?.map((g) => (
                <span key={g.id} className="rounded-md bg-secondary px-2 py-0.5 text-xs">
                  {g.name}
                </span>
              ))}
            </div>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              {data.overview}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() =>
                  onNavigate({
                    name: "watch",
                    type,
                    id,
                    season: type === "tv" ? season : undefined,
                    episode: type === "tv" ? 1 : undefined,
                  })
                }
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
              >
                <Play className="h-4 w-4 fill-current" />
                {type === "tv" ? "Play S1E1" : "Play"}
              </button>
              {trailer && (
                <a
                  href={`https://www.youtube.com/watch?v=${trailer.key}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center rounded-xl bg-secondary px-5 py-2.5 text-sm ring-1 ring-border"
                >
                  Trailer
                </a>
              )}
            </div>
            {data.credits?.cast?.length ? (
              <div className="mt-6">
                <h3 className="mb-2 text-sm font-semibold text-muted-foreground">Cast</h3>
                <p className="text-sm">
                  {data.credits.cast
                    .slice(0, 8)
                    .map((c) => c.name)
                    .join(", ")}
                </p>
              </div>
            ) : null}
          </div>
        </div>

        {type === "tv" && data.seasons && (
          <div className="mt-10">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <h2 className="text-xl font-semibold">Episodes</h2>
              <select
                value={season}
                onChange={(e) => setSeason(Number(e.target.value))}
                className="rounded-lg border border-border bg-secondary px-3 py-1.5 text-sm"
              >
                {data.seasons
                  .filter((s) => s.season_number > 0)
                  .map((s) => (
                    <option key={s.season_number} value={s.season_number}>
                      {s.name || `Season ${s.season_number}`}
                    </option>
                  ))}
              </select>
            </div>
            <div className="space-y-2">
              {episodes.map((ep) => (
                <button
                  key={ep.id}
                  type="button"
                  onClick={() =>
                    onNavigate({
                      name: "watch",
                      type: "tv",
                      id,
                      season: ep.season_number,
                      episode: ep.episode_number,
                    })
                  }
                  className="flex w-full gap-3 rounded-xl bg-card p-3 text-left ring-1 ring-border/50 transition hover:ring-primary/40"
                >
                  {ep.still_path ? (
                    <img
                      src={imgUrl(ep.still_path, "w342")!}
                      alt=""
                      className="h-16 w-28 shrink-0 rounded-lg object-cover"
                    />
                  ) : (
                    <div className="grid h-16 w-28 shrink-0 place-items-center rounded-lg bg-secondary text-xs text-muted-foreground">
                      E{ep.episode_number}
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="font-medium">
                      {ep.episode_number}. {ep.name}
                    </p>
                    <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{ep.overview}</p>
                  </div>
                  <Play className="mt-1 h-4 w-4 shrink-0 text-primary" />
                </button>
              ))}
            </div>
          </div>
        )}

        {data.similar?.results?.length ? (
          <div className="mt-10 -mx-4 sm:-mx-6">
            <MediaRow
              title="More like this"
              items={data.similar.results}
              type={type}
              onOpen={(t, i) => onNavigate({ name: "detail", type: t, id: i })}
            />
          </div>
        ) : null}
      </div>
    </div>
  );
}
