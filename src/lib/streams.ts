import type { StreamServer } from "@/components/player";

export type WatchKind = "movie" | "tv";

/**
 * Openly licensed test films (Blender Foundation, CC BY) used to exercise the
 * player. Swap these for streams you own or have a licence for.
 */
export const TEST_SERVERS: StreamServer[] = [
  {
    id: "big-buck-bunny",
    name: "Big Buck Bunny",
    shortName: "BBB",
    url: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8",
    type: "hls",
    priority: 1,
    description: "Test film · Blender Foundation (CC BY)",
  },
  {
    id: "tears-of-steel",
    name: "Tears of Steel",
    shortName: "ToS",
    url: "https://demo.unified-streaming.com/k8s/features/stable/video/tears-of-steel/tears-of-steel.ism/.m3u8",
    type: "hls",
    priority: 2,
    description: "Test film · Blender Foundation (CC BY)",
  },
];
