import { createFileRoute } from "@tanstack/react-router";
import { Browse } from "@/components/prime/browse";

export const Route = createFileRoute("/search")({
 head: () => ({ meta: [
 { title: "Search | Prime Video TV" },
 { name: "description", content: "Explore search in the Prime Video television interface demo." },
 { property: "og:title", content: "Search | Prime Video TV" },
 { property: "og:description", content: "Explore search with movies, shows, and interactive title previews." },
 { property: "og:type", content: "website" },
 { name: "twitter:card", content: "summary_large_image" },
 ] }),
 component: Page,
});
function Page() { return <Browse section="Search" />; }
