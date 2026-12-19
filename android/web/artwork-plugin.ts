import type { Plugin } from 'vite';
import { readFile, readdir, mkdir } from 'node:fs/promises';
import { resolve, basename } from 'node:path';
import { tmpdir } from 'node:os';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
const exec = promisify(execFile);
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
      const sources: Record<string, string> = JSON.parse(await readFile(resolve(import.meta.dirname, 'artwork-sources.json'), 'utf8'));
      const cache = resolve(tmpdir(), 'prime-tv-artwork');
      await mkdir(cache, { recursive: true });
      const files = (await readdir(directory)).filter(f => f.endsWith('.asset.json'));
      // Limit simultaneous transfers; failed/missing artwork must stop the APK build.
      for (let i = 0; i < files.length; i += 4) {
        await Promise.all(files.slice(i, i + 4).map(async file => {
          const path = resolve(directory, file);
          const pointer: Pointer = JSON.parse(await readFile(path, 'utf8'));
          pointers.set(path, pointer);
          const target = resolve(cache, filename(pointer));
          const source = sources[pointer.original_filename];
          if (!source || !source.startsWith('https://image.tmdb.org/t/p/')) {
            throw new Error(`Missing public artwork source: ${file}`);
          }
          await exec('curl', ['--fail', '--location', '--silent', '--show-error', '--max-time', '60', '--output', target, source]);
          const binary = await readFile(target);
          // Public image CDNs can re-encode the same artwork between regions.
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
