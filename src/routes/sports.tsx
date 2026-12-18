import { createFileRoute } from "@tanstack/react-router";
import { Browse } from "@/components/prime/browse";

export const Route = createFileRoute("/sports")({
 head: () => ({ meta: [
 { title: "Sports | Prime Video TV" },
 { name: "description", content: "Explore sports in the Prime Video television interface demo." },
 { property: "og:title", content: "Sports | Prime Video TV" },
 { property: "og:description", content: "Explore sports with movies, shows, and interactive title previews." },
 { property: "og:type", content: "website" },
 { name: "twitter:card", content: "summary_large_image" },
 ] }),
 component: Page,
});
function Page() { return <Browse section="Sports" />; }
