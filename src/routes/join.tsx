import { createFileRoute } from "@tanstack/react-router";
import { Browse } from "@/components/prime/browse";

export const Route = createFileRoute("/join")({
 head: () => ({ meta: [
 { title: "Join Prime | Prime Video TV" },
 { name: "description", content: "Explore join prime in the Prime Video television interface demo." },
 { property: "og:title", content: "Join Prime | Prime Video TV" },
 { property: "og:description", content: "Explore join prime with movies, shows, and interactive title previews." },
 { property: "og:type", content: "website" },
 { name: "twitter:card", content: "summary_large_image" },
 ] }),
 component: Page,
});
function Page() { return <Browse section="Join Prime" />; }
