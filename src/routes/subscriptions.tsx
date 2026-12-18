import { createFileRoute } from "@tanstack/react-router";
import { Browse } from "@/components/prime/browse";

export const Route = createFileRoute("/subscriptions")({
 head: () => ({ meta: [
 { title: "Subscriptions | Prime Video TV" },
 { name: "description", content: "Explore subscriptions in the Prime Video television interface demo." },
 { property: "og:title", content: "Subscriptions | Prime Video TV" },
 { property: "og:description", content: "Explore subscriptions with movies, shows, and interactive title previews." },
 { property: "og:type", content: "website" },
 { name: "twitter:card", content: "summary_large_image" },
 ] }),
 component: Page,
});
function Page() { return <Browse section="Subscriptions" />; }
