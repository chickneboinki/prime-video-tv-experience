import { createFileRoute } from "@tanstack/react-router";
import { Browse } from "@/components/prime/browse";

export const Route = createFileRoute("/tv-shows")({
 head: () => ({ meta: [
 { title: "TV Shows | Prime Video TV" },
 { name: "description", content: "Explore tv shows in the Prime Video television interface demo." },
 { property: "og:title", content: "TV Shows | Prime Video TV" },
 { property: "og:description", content: "Explore tv shows with movies, shows, and interactive title previews." },
 { property: "og:type", content: "website" },
 { name: "twitter:card", content: "summary_large_image" },
 ] }),
 component: Page,
});
function Page() { return <Browse section="TV Shows" />; }
