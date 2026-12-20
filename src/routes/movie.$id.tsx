import { createFileRoute } from "@tanstack/react-router";
import { useBirchNavigate } from "@/components/birchflix/navigate";
import { DetailPage } from "@/components/birchflix/DetailPage";

export const Route = createFileRoute("/movie/$id")({
  head: () => ({
    meta: [
      { title: "Movie details | Birchflix" },
      { name: "description", content: "Cast, trailer and details for this movie." },
      { property: "og:title", content: "Movie details | Birchflix" },
      { property: "og:description", content: "Cast, trailer and details for this movie." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  const onNavigate = useBirchNavigate();
  const { id } = Route.useParams();
  return <DetailPage key={id} type="movie" id={Number(id)} onNavigate={onNavigate} />;
}
