import photographs from "./gallery-photos.json";

export type GalleryPhoto = {
  id: string;
  width: number;
  height: number;
  fullWidth: number;
  fullHeight: number;
  alt: string;
  src: string;
  srcSet: string;
  full: string;
  featured: boolean;
};

// Albums follow the site's existing data-file architecture. Array order is display order.
export const galleryAlbums = [
  {
    slug: "ugly-sweater-christmas-party-2026",
    title: "AWAARA Presents: Ugly Sweater Christmas Party",
    date: "2026-12-25",
    dateLabel: "December 25, 2026",
    location: "Calgary, Canada",
    venue: "LVL THREE Bar & Lounge",
    photographer: "Chhavi Pahuja",
    photographerUrl: "https://www.picdrop.com/chhavipahujaphotography/MwqFxMEPXx",
    published: true,
    coverId: "0006",
    photos: photographs as GalleryPhoto[],
  },
];

export const publishedAlbums = galleryAlbums.filter(
  (album) => album.published && album.photos.length > 0,
);
export const getAlbum = (slug: string) => publishedAlbums.find((album) => album.slug === slug);
export type GalleryAlbum = (typeof galleryAlbums)[number];

export function gallerySchema(album?: GalleryAlbum) {
  return {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: album?.title ?? "The AWAARA Gallery",
    description: "Relive the energy, the music and the moments that made the night unforgettable.",
    url: `https://awaara.live/gallery${album ? `/${album.slug}` : ""}`,
    ...(album
      ? {
          dateCreated: album.date,
          contentLocation: { "@type": "Place", name: `${album.venue}, ${album.location}` },
          numberOfItems: album.photos.length,
          image: album.photos.map((photo) => ({
            "@type": "ImageObject",
            contentUrl: `https://awaara.live${photo.full}`,
            thumbnailUrl: `https://awaara.live${photo.src}`,
            caption: photo.alt,
            creditText: `Photography by ${album.photographer}`,
            creator: { "@type": "Person", name: album.photographer },
          })),
        }
      : {}),
  };
}
