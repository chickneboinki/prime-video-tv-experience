import { createFileRoute } from "@tanstack/react-router";
import { useBirchNavigate } from "@/components/birchflix/navigate";
import { HomePage } from "@/components/birchflix/HomePage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Birchflix — Movies and TV" },
      { name: "description", content: "Browse trending movies and TV shows on Birchflix." },
      { property: "og:title", content: "Birchflix — Movies and TV" },
      { property: "og:description", content: "Browse trending movies and TV shows on Birchflix." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  const onNavigate = useBirchNavigate();
  return <HomePage onNavigate={onNavigate} />;
}
