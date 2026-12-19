import type { Plugin } from 'vite';
import { readFile, readdir } from 'node:fs/promises';
import { resolve, basename } from 'node:path';
import { gunzipSync } from 'node:zlib';
type Pointer = { asset_id: string; original_filename: string; url: string; content_type: string; size: number };
const filename = (p: Pointer) => `${p.asset_id}-${basename(p.original_filename)}`;
/** Materialize existing CDN pointers into generated APK assets, never source files. */
export function bundledArtwork(): Plugin {
  const pointers = new Map<string, Pointer>();
  return {
    name: 'bundle-tv-artwork',
    enforce: 'pre',
    async buildStart() {
      const directory = resolve(import.meta.dirname, '../../src/assets');
      const artwork: Record<string, string> = JSON.parse(gunzipSync(await readFile(resolve(import.meta.dirname, 'artwork-bundle.json.gz'))).toString('utf8'));
      const files = (await readdir(directory)).filter(f => f.endsWith('.asset.json'));
      // Use verified local artwork; CI must not depend on regional CDN responses.
      for (let i = 0; i < files.length; i += 4) {
        await Promise.all(files.slice(i, i + 4).map(async file => {
          const path = resolve(directory, file);
          const pointer: Pointer = JSON.parse(await readFile(path, 'utf8'));
          pointers.set(path, pointer);
          const encoded = artwork[pointer.original_filename];
          if (!encoded) {
            throw new Error(`Missing bundled artwork: ${file}`);
          }
          const binary = Buffer.from(encoded, 'base64');
          if (binary.length < 10_000 || binary[0] !== 0xff || binary[1] !== 0xd8) {
            throw new Error(`Artwork download was not the expected JPEG: ${file}`);
          }
          this.emitFile({ type: 'asset', fileName: `artwork/${filename(pointer)}`, source: binary });
        }));
      }
    },
    load(id) {
      const pointer = pointers.get(id);
      if (pointer) return JSON.stringify({ ...pointer, url: `/assets/artwork/${filename(pointer)}` });
      return null;
    },
  };
}
