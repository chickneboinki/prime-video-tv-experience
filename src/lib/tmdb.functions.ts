import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { TMDB_BASE } from "@/config";

const input = z.object({
  path: z
    .string()
    .max(80)
    .regex(/^\/[a-z0-9_/]+$/),
  params: z.record(z.string().max(40), z.union([z.string().max(200), z.number()])),
});

/** Read-only TMDB proxy so the API key never reaches the browser. */
export const tmdbRequest = createServerFn({ method: "GET" })
  .inputValidator((d) => input.parse(d))
  .handler(async ({ data }) => {
    const key = process.env["TMDB_API_KEY"];
    if (!key) throw new Error("TMDB key is not set");
    const url = new URL(`${TMDB_BASE}${data.path}`);
    url.searchParams.set("language", "en-US");
    for (const [k, v] of Object.entries(data.params)) url.searchParams.set(k, String(v));
    url.searchParams.set("api_key", key);
    const res = await fetch(url.toString());
    if (!res.ok) {
      console.error(`TMDB ${res.status} ${data.path}`);
      throw new Error("The catalog is unavailable right now");
    }
    return res.text();
  });
