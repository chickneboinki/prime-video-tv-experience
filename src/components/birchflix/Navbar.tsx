import { Search, Film, Tv, Home, X } from "lucide-react";
import { SITE_NAME } from "@/config";

import type { Route } from "./navigate";

interface Props {
  route: Route;
  onNavigate: (r: Route) => void;
  searchValue: string;
  onSearchChange: (v: string) => void;
  onSearchSubmit: () => void;
}

export function Navbar({ route, onNavigate, searchValue, onSearchChange, onSearchSubmit }: Props) {
  const isWatch = route.name === "watch";
  if (isWatch) return null;

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3">
        <button
          type="button"
          onClick={() => onNavigate({ name: "home" })}
          className="flex items-center gap-2 font-bold tracking-tight text-primary"
        >
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground text-sm">
            B
          </span>
          <span className="hidden sm:inline text-foreground">{SITE_NAME}</span>
        </button>

        <nav className="hidden md:flex items-center gap-1 ml-2">
          {(
            [
              { name: "home" as const, label: "Home", icon: Home },
              { name: "movies" as const, label: "Movies", icon: Film },
              { name: "tv" as const, label: "TV", icon: Tv },
            ] as const
          ).map((item) => {
            const active = route.name === item.name;
            const Icon = item.icon;
            return (
              <button
                key={item.name}
                type="button"
                onClick={() => onNavigate({ name: item.name })}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm transition ${
                  active
                    ? "bg-secondary text-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </button>
            );
          })}
        </nav>

        <form
          className="ml-auto flex flex-1 max-w-md items-center gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            onSearchSubmit();
          }}
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={searchValue}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search movies & shows…"
              className="w-full rounded-xl border border-border bg-secondary/80 py-2 pl-9 pr-9 text-sm outline-none ring-primary/40 focus:ring-2"
            />
            {searchValue && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </form>
      </div>
    </header>
  );
}
