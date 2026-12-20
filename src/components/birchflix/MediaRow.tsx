import type { MediaType, TmdbItem } from "@/lib/tmdb";
import { MediaCard } from "./MediaCard";

interface Props {
  title: string;
  items: TmdbItem[];
  type?: MediaType;
  onOpen: (type: MediaType, id: number) => void;
}

export function MediaRow({ title, items, type, onOpen }: Props) {
  if (!items.length) return null;
  return (
    <section className="mb-8">
      <h2 className="mb-3 px-4 text-lg font-semibold tracking-tight sm:px-6">{title}</h2>
      <div className="scrollbar-hide flex gap-3 overflow-x-auto px-4 pb-2 sm:px-6">
        {items.map((item) => (
          <MediaCard key={`${item.id}-${item.media_type || type}`} item={item} type={type} onOpen={onOpen} />
        ))}
      </div>
    </section>
  );
}
