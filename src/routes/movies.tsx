import { createFileRoute } from "@tanstack/react-router";
import { useBirchNavigate } from "@/components/birchflix/navigate";
import { BrowsePage } from "@/components/birchflix/BrowsePage";

export const Route = createFileRoute("/movies")({
  head: () => ({
    meta: [
      { title: "Movies | Birchflix" },
      { name: "description", content: "Popular and top rated movies on Birchflix." },
      { property: "og:title", content: "Movies | Birchflix" },
      { property: "og:description", content: "Popular and top rated movies on Birchflix." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  const onNavigate = useBirchNavigate();
  return <BrowsePage type="movie" onNavigate={onNavigate} />;
}
