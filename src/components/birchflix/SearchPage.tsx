import { useEffect, useState } from "react";
import { MediaCard } from "./MediaCard";
import { searchMulti, type TmdbItem } from "@/lib/tmdb";
import type { Route } from "./navigate";

interface Props {
  query: string;
  onNavigate: (r: Route) => void;
}

export function SearchPage({ query, onNavigate }: Props) {
  const [items, setItems] = useState<TmdbItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!query.trim()) {
      setItems([]);
      return;
    }
    let cancelled = false;
    setLoading(true);
    setError(null);
    searchMulti(query.trim())
      .then((data) => {
        if (cancelled) return;
        setItems(data.results.filter((x) => x.media_type === "movie" || x.media_type === "tv"));
      })
      .catch((e) => {
        if (!cancelled) setError(e instanceof Error ? e.message : "Search failed");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [query]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <h1 className="mb-4 text-2xl font-bold">
        {query ? `Results for “${query}”` : "Search"}
      </h1>
      {loading && <p className="text-sm text-muted-foreground">Searching…</p>}
      {error && <p className="text-sm text-red-300">{error}</p>}
      {!loading && !items.length && query && (
        <p className="text-sm text-muted-foreground">No matches.</p>
      )}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {items.map((item) => (
          <div key={`${item.media_type}-${item.id}`} className="w-full [&_button]:w-full">
            <MediaCard
              item={item}
              onOpen={(t, id) => onNavigate({ name: "detail", type: t, id })}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
