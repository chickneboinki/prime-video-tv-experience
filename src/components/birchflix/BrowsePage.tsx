import { useEffect, useState } from "react";
import { MediaCard } from "./MediaCard";
import { getPopular, getTopRated, type MediaType, type TmdbItem } from "@/lib/tmdb";
import type { Route } from "./navigate";

interface Props {
  type: MediaType;
  onNavigate: (r: Route) => void;
}

export function BrowsePage({ type, onNavigate }: Props) {
  const [tab, setTab] = useState<"popular" | "top">("popular");
  const [items, setItems] = useState<TmdbItem[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setPage(1);
  }, [type, tab]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    (async () => {
      try {
        const data =
          tab === "popular" ? await getPopular(type, page) : await getTopRated(type, page);
        if (cancelled) return;
        setItems((prev) => (page === 1 ? data.results : [...prev, ...data.results]));
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [type, tab, page]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <h1 className="text-2xl font-bold">{type === "movie" ? "Movies" : "TV Shows"}</h1>
        <div className="flex gap-2">
          {(["popular", "top"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`rounded-lg px-3 py-1.5 text-sm ${
                tab === t ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"
              }`}
            >
              {t === "popular" ? "Popular" : "Top rated"}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {items.map((item) => (
          <div key={item.id} className="w-full [&_button]:w-full">
            <MediaCard
              item={item}
              type={type}
              onOpen={(t, id) => onNavigate({ name: "detail", type: t, id })}
            />
          </div>
        ))}
      </div>

      <div className="mt-8 flex justify-center">
        <button
          type="button"
          disabled={loading}
          onClick={() => setPage((p) => p + 1)}
          className="rounded-xl bg-secondary px-5 py-2.5 text-sm ring-1 ring-border hover:bg-accent disabled:opacity-50"
        >
          {loading ? "Loading…" : "Load more"}
        </button>
      </div>
    </div>
  );
}
