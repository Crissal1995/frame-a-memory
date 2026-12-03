import type { ImageMetadata } from 'astro';

/**
 * Gallery images live in `src/assets/gallery/`. Drop a new web-sized image in
 * that folder and it is picked up automatically. Add alt text and an optional
 * caption here, keyed by file name; if missing, the file name is used as alt
 * text (not ideal — add real alt text).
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
    alt: 'A framed 5x5 grid of painted tiles in ochre, sage, sky blue and peach',
    caption: 'Team day — 25 tiles',
  },
  'gallery-02.webp': {
    alt: 'A wide framed grid of fifty painted tiles in mixed colours',
    caption: 'Corporate event — 50 tiles',
  },
  'gallery-03.webp': {
    alt: 'Five tall painted tiles side by side in a wooden frame',
    caption: 'Family — 5 tiles',
  },
  'gallery-04.webp': {
    alt: 'A framed 4x4 grid of painted tiles in blue, green, ochre and terracotta',
    caption: 'Workshop — 16 tiles',
  },
  'gallery-05.webp': {
    alt: 'A framed 5x5 grid of painted tiles in warm colours',
    caption: 'Bachelorette — 25 tiles',
  },
  'gallery-06.webp': {
    alt: 'A single peach-coloured painted tile in a small frame',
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
