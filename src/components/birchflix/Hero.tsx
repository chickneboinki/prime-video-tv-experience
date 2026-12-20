import { Play, Info } from "lucide-react";
import { imgUrl, mediaTitle, mediaYear, type MediaType, type TmdbItem } from "@/lib/tmdb";

interface Props {
  item: TmdbItem;
  type?: MediaType;
  onPlay: () => void;
  onInfo: () => void;
}

export function Hero({ item, type, onPlay, onInfo }: Props) {
  const backdrop = imgUrl(item.backdrop_path || item.poster_path, "w1280");
  const title = mediaTitle(item);
  const year = mediaYear(item);
  const rating = item.vote_average ? item.vote_average.toFixed(1) : null;
  const kind = type || (item.title ? "movie" : "tv");

  return (
    <section className="relative mb-6 min-h-[52vh] w-full overflow-hidden sm:min-h-[62vh]">
      {backdrop && (
        <img
          src={backdrop}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/30" />

      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-4 pb-10 pt-24 sm:px-6 sm:pb-14">
        <p className="mb-2 text-xs font-medium uppercase tracking-widest text-primary">
          Featured {kind === "tv" ? "Series" : "Film"}
        </p>
        <h1 className="max-w-2xl text-3xl font-bold leading-tight sm:text-5xl">{title}</h1>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          {year && <span>{year}</span>}
          {rating && (
            <>
              <span>·</span>
              <span className="text-primary">{rating} ★</span>
            </>
          )}
        </div>
        <p className="mt-3 max-w-xl line-clamp-3 text-sm text-muted-foreground sm:text-base">
          {item.overview}
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onPlay}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition hover:brightness-110"
          >
            <Play className="h-4 w-4 fill-current" />
            Play
          </button>
          <button
            type="button"
            onClick={onInfo}
            className="inline-flex items-center gap-2 rounded-xl bg-secondary px-5 py-2.5 text-sm font-medium text-foreground ring-1 ring-border transition hover:bg-accent"
          >
            <Info className="h-4 w-4" />
            Details
          </button>
        </div>
      </div>
    </section>
  );
}
