import type { ImageMetadata } from 'astro';

/**
 * Gallery images live in `src/assets/gallery/`. Drop a new image in that
 * folder and it is picked up automatically. Optionally add alt text and a
 * caption here (keyed by file name) — if missing, the file name is used as
 * alt text.
 */
const imageModules = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/gallery/*.{jpg,jpeg,png,webp,avif}',
  { eager: true },
);

interface GalleryMeta {
  alt: string;
  caption?: string;
}

const metadata: Record<string, GalleryMeta> = {
  'gallery-01.webp': {
    alt: 'A framed 5x5 grid of hand-painted tiles in warm colours',
    caption: 'Team day — 25 tiles',
  },
  'gallery-02.webp': {
    alt: 'A wide 5x10 framed grid of hand-painted tiles',
    caption: 'Corporate event — 50 tiles',
  },
  'gallery-03.webp': {
    alt: 'Five hand-painted tiles in a row inside a wooden frame',
    caption: 'Family — 5 tiles',
  },
  'gallery-04.webp': {
    alt: 'A 4x4 framed grid of painted tiles with mixed patterns',
    caption: 'Workshop — 16 tiles',
  },
  'gallery-05.webp': {
    alt: 'A 5x5 framed tile grid with playful colours',
    caption: 'Bachelorette — 25 tiles',
  },
  'gallery-06.webp': {
    alt: 'A single hand-painted tile in a small frame',
    caption: 'Keepsake — 1 tile',
  },
};

export interface GalleryImage {
  src: ImageMetadata;
  alt: string;
  caption?: string;
  filename: string;
}

export const galleryImages: GalleryImage[] = Object.entries(imageModules)
  .map(([path, mod]) => {
    const filename = path.split('/').pop() ?? path;
    const meta = metadata[filename];
    return {
      src: mod.default,
      alt: meta?.alt ?? filename,
      caption: meta?.caption,
      filename,
    };
  })
  .sort((a, b) => a.filename.localeCompare(b.filename));
