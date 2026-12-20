import { createFileRoute } from "@tanstack/react-router";
import { useBirchNavigate } from "@/components/birchflix/navigate";
import { BrowsePage } from "@/components/birchflix/BrowsePage";

export const Route = createFileRoute("/tv/")({
  head: () => ({
    meta: [
      { title: "TV Shows | Birchflix" },
      { name: "description", content: "Popular and top rated TV shows on Birchflix." },
      { property: "og:title", content: "TV Shows | Birchflix" },
      { property: "og:description", content: "Popular and top rated TV shows on Birchflix." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  const onNavigate = useBirchNavigate();
  return <BrowsePage type="tv" onNavigate={onNavigate} />;
}
