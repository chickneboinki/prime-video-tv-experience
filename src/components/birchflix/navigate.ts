import { useNavigate } from "@tanstack/react-router";
import { useCallback } from "react";

export type Route =
  | { name: "home" }
  | { name: "search"; q?: string | undefined }
  | { name: "movies" }
  | { name: "tv" }
  | { name: "detail"; type: "movie" | "tv"; id: number }
  | {
      name: "watch";
      type: "movie" | "tv";
      id: number;
      season?: number | undefined;
      episode?: number | undefined;
    };

/** Maps the Birchflix page actions onto the app's real routes. */
export function useBirchNavigate() {
  const navigate = useNavigate();
  return useCallback(
    (r: Route) => {
      switch (r.name) {
        case "home":
          void navigate({ to: "/" });
          break;
        case "movies":
          void navigate({ to: "/movies" });
          break;
        case "tv":
          void navigate({ to: "/tv" });
          break;
        case "search":
          void navigate({ to: "/search", search: r.q ? { q: r.q } : {} });
          break;
        case "detail":
          if (r.type === "movie") {
            void navigate({ to: "/movie/$id", params: { id: String(r.id) } });
          } else {
            void navigate({ to: "/tv/$id", params: { id: String(r.id) } });
          }
          break;
        case "watch":
          if (r.type === "tv") {
            void navigate({
              to: "/watch/tv/$id/$season/$episode",
              params: {
                id: String(r.id),
                season: String(r.season ?? 1),
                episode: String(r.episode ?? 1),
              },
            });
          } else {
            void navigate({ to: "/watch/movie/$id", params: { id: String(r.id) } });
          }
          break;
      }
    },
    [navigate],
  );
}
