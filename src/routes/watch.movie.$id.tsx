import { createFileRoute } from "@tanstack/react-router";
import { useBirchNavigate } from "@/components/birchflix/navigate";
import { WatchPage } from "@/components/birchflix/WatchPage";

export const Route = createFileRoute("/watch/movie/$id")({
  head: () => ({
    meta: [
      { title: "Watch | Birchflix" },
      { name: "description", content: "Birchflix player." },
      { property: "og:title", content: "Watch | Birchflix" },
      { property: "og:description", content: "Birchflix player." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  const onNavigate = useBirchNavigate();
  const { id } = Route.useParams();
  return <WatchPage type="movie" id={Number(id)} onNavigate={onNavigate} />;
}
