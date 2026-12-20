import { Star } from "lucide-react";
import { imgUrl, mediaTitle, mediaYear, type MediaType, type TmdbItem } from "@/lib/tmdb";

interface Props {
  item: TmdbItem;
  type?: MediaType | undefined;
  onOpen: (type: MediaType, id: number) => void;
}

export function MediaCard({ item, type, onOpen }: Props) {
  const resolvedType: MediaType =
    type ||
    (item.media_type === "tv" ? "tv" : item.media_type === "movie" ? "movie" : item.title ? "movie" : "tv");

  if (item.media_type === "person") return null;

  const poster = imgUrl(item.poster_path, "w342");
  const title = mediaTitle(item);
  const year = mediaYear(item);
  const rating = item.vote_average ? item.vote_average.toFixed(1) : null;

  return (
    <button
      type="button"
      onClick={() => onOpen(resolvedType, item.id)}
      className="group w-[130px] shrink-0 text-left sm:w-[150px]"
    >
      <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-card ring-1 ring-border/50 transition group-hover:ring-primary/50 group-hover:scale-[1.03]">
        {poster ? (
          <img src={poster} alt={title} loading="lazy" className="h-full w-full object-cover" />
        ) : (
          <div className="grid h-full place-items-center text-xs text-muted-foreground">No art</div>
        )}
        <div className="poster-shine absolute inset-0 opacity-0 transition group-hover:opacity-100" />
        {rating && (
          <span className="absolute left-1.5 top-1.5 flex items-center gap-0.5 rounded-md bg-black/70 px-1.5 py-0.5 text-[10px] font-medium text-primary">
            <Star className="h-2.5 w-2.5 fill-primary" />
            {rating}
          </span>
        )}
      </div>
      <div className="mt-2 px-0.5">
        <p className="line-clamp-2 text-sm font-medium leading-snug">{title}</p>
        <p className="mt-0.5 text-xs text-muted-foreground">
          {year}
          {year && " · "}
          {resolvedType === "tv" ? "TV" : "Movie"}
        </p>
      </div>
    </button>
  );
}
