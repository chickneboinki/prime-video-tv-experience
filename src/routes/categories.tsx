import { createFileRoute } from "@tanstack/react-router";
import { Browse } from "@/components/prime/browse";

export const Route = createFileRoute("/categories")({
 head: () => ({ meta: [
 { title: "Categories | Prime Video TV" },
 { name: "description", content: "Explore categories in the Prime Video television interface demo." },
 { property: "og:title", content: "Categories | Prime Video TV" },
 { property: "og:description", content: "Explore categories with movies, shows, and interactive title previews." },
 { property: "og:type", content: "website" },
 { name: "twitter:card", content: "summary_large_image" },
 ] }),
 component: Page,
});
function Page() { return <Browse section="Categories" />; }
