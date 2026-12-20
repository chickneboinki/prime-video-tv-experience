import { useRouterState } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { Navbar } from "./Navbar";
import { useBirchNavigate, type Route } from "./navigate";

function routeFromPath(pathname: string, q: string): Route {
  if (pathname.startsWith("/watch")) return { name: "watch", type: "movie", id: 0 };
  if (pathname === "/") return { name: "home" };
  if (pathname === "/movies") return { name: "movies" };
  if (pathname === "/tv" || pathname === "/tv/") return { name: "tv" };
  if (pathname === "/search") return { name: "search", q };
  return { name: "detail", type: "movie", id: 0 };
}

export function BirchShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const urlQ = useRouterState({
    select: (s) => {
      const q = (s.location.search as Record<string, unknown>)["q"];
      return typeof q === "string" ? q : "";
    },
  });
  const navigate = useBirchNavigate();
  const [searchValue, setSearchValue] = useState(urlQ);

  useEffect(() => {
    setSearchValue(urlQ);
  }, [urlQ]);

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <Navbar
        route={routeFromPath(pathname, urlQ)}
        onNavigate={navigate}
        searchValue={searchValue}
        onSearchChange={setSearchValue}
        onSearchSubmit={() => {
          const q = searchValue.trim();
          if (q) navigate({ name: "search", q });
        }}
      />
      <main>{children}</main>
    </div>
  );
}
