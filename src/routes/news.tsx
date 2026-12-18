import { createFileRoute } from "@tanstack/react-router";
import { Browse } from "@/components/prime/browse";

export const Route = createFileRoute("/news")({
 head: () => ({ meta: [
 { title: "News | Prime Video TV" },
 { name: "description", content: "Explore news in the Prime Video television interface demo." },
 { property: "og:title", content: "News | Prime Video TV" },
 { property: "og:description", content: "Explore news with movies, shows, and interactive title previews." },
 { property: "og:type", content: "website" },
 { name: "twitter:card", content: "summary_large_image" },
 ] }),
 component: Page,
});
function Page() { return <Browse section="News" />; }
