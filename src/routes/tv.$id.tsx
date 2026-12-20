import { createFileRoute } from "@tanstack/react-router";
import { useBirchNavigate } from "@/components/birchflix/navigate";
import { DetailPage } from "@/components/birchflix/DetailPage";

export const Route = createFileRoute("/tv/$id")({
  head: () => ({
    meta: [
      { title: "Show details | Birchflix" },
      { name: "description", content: "Seasons, episodes and details for this show." },
      { property: "og:title", content: "Show details | Birchflix" },
      { property: "og:description", content: "Seasons, episodes and details for this show." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  const onNavigate = useBirchNavigate();
  const { id } = Route.useParams();
  return <DetailPage key={id} type="tv" id={Number(id)} onNavigate={onNavigate} />;
}
