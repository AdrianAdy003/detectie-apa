import sharp from 'sharp';
import path from 'node:path';

// Citește dimensiunile reale ale unei imagini din `public/` la build, ca atributele
// width/height să corespundă fișierului (evită „săritura” paginii la încărcare).
const cache = new Map<string, { width: number; height: number }>();

export async function publicImageSize(src: string) {
  const cached = cache.get(src);
  if (cached) return cached;
  const meta = await sharp(path.join(process.cwd(), 'public', src), { limitInputPixels: false }).metadata();
  const size = { width: meta.width ?? 1200, height: meta.height ?? 800 };
  cache.set(src, size);
  return size;
}
