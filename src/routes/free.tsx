import { createFileRoute } from "@tanstack/react-router";
import { Browse } from "@/components/prime/browse";

export const Route = createFileRoute("/free")({
 head: () => ({ meta: [
 { title: "Free to Me | Prime Video TV" },
 { name: "description", content: "Explore free to me in the Prime Video television interface demo." },
 { property: "og:title", content: "Free to Me | Prime Video TV" },
 { property: "og:description", content: "Explore free to me with movies, shows, and interactive title previews." },
 { property: "og:type", content: "website" },
 { name: "twitter:card", content: "summary_large_image" },
 ] }),
 component: Page,
});
function Page() { return <Browse section="Free to Me" />; }
