import { createFileRoute } from "@tanstack/react-router";
import { Browse } from "@/components/prime/browse";

export const Route = createFileRoute("/movies")({
 head: () => ({ meta: [
 { title: "Movies | Prime Video TV" },
 { name: "description", content: "Explore movies in the Prime Video television interface demo." },
 { property: "og:title", content: "Movies | Prime Video TV" },
 { property: "og:description", content: "Explore movies with movies, shows, and interactive title previews." },
 { property: "og:type", content: "website" },
 { name: "twitter:card", content: "summary_large_image" },
 ] }),
 component: Page,
});
function Page() { return <Browse section="Movies" />; }
