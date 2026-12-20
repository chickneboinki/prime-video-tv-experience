import { createFileRoute } from "@tanstack/react-router";
import { useBirchNavigate } from "@/components/birchflix/navigate";
import { SearchPage } from "@/components/birchflix/SearchPage";

export const Route = createFileRoute("/search")({
  validateSearch: (search: Record<string, unknown>): { q?: string } => {
    const q = search["q"];
    return typeof q === "string" && q ? { q } : {};
  },
  head: () => ({
    meta: [
      { title: "Search | Birchflix" },
      { name: "description", content: "Search movies and TV shows on Birchflix." },
      { property: "og:title", content: "Search | Birchflix" },
      { property: "og:description", content: "Search movies and TV shows on Birchflix." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  const onNavigate = useBirchNavigate();
  const { q } = Route.useSearch();
  return <SearchPage query={q ?? ""} onNavigate={onNavigate} />;
}
