import { ClientOnly } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";

import { CustomPlayer } from "@/components/player";
import { TEST_SERVERS, type WatchKind } from "@/lib/streams";
import { getDetail, imgUrl, mediaTitle } from "@/lib/tmdb";
import type { Route } from "./navigate";

type Props = {
  type: WatchKind;
  id: number;
  season?: number;
  episode?: number;
  onNavigate: (route: Route) => void;
};

export function WatchPage({ type, id, season = 1, episode = 1, onNavigate }: Props) {
  const [title, setTitle] = useState("Loading…");
  const [poster, setPoster] = useState<string | null>(null);

  useEffect(() => {
    getDetail(type, id)
      .then((d) => {
        setTitle(mediaTitle(d));
        setPoster(imgUrl(d.backdrop_path, "w1280"));
      })
      .catch(() => setTitle("Untitled"));
  }, [type, id]);

  // Block pop-ups from this page while watching.
  useEffect(() => {
    const prev = window.open;
    window.open = function blockedOpen() {
      return null;
    } as typeof window.open;
    return () => {
      window.open = prev;
    };
  }, []);

  return (
    <div className="flex min-h-dvh flex-col bg-black">
      <div className="flex flex-wrap items-center gap-2 border-b border-white/10 px-3 py-2">
        <button
          type="button"
          onClick={() => onNavigate({ name: "detail", type, id })}
          className="inline-flex min-h-11 items-center gap-1 rounded-lg px-2 py-1.5 text-sm text-white/80 hover:bg-white/10"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-white">{title}</p>
          <p className="text-[11px] text-white/50">
            Player test · plays an open test film, not this title
            {type === "tv" ? ` · S${season}E${episode}` : ""}
          </p>
        </div>
      </div>

      <div className="mx-auto w-full max-w-6xl flex-1 p-3 sm:p-6">
        <ClientOnly fallback={null}>
          <CustomPlayer
            title="Big Buck Bunny (test film)"
            servers={TEST_SERVERS}
            storageKey="test-film"
            {...(poster ? { poster } : {})}
          />
        </ClientOnly>
      </div>
    </div>
  );
}
