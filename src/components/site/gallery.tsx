import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { publishedAlbums, type GalleryAlbum, type GalleryPhoto } from "@/data/gallery";
import { SectionHeading } from "./reveal";

export function PhotoGrid({
  photos,
  homepage = false,
}: {
  photos: GalleryPhoto[];
  homepage?: boolean;
}) {
  return (
    <div
      className={
        homepage ? "gallery-editorial" : "columns-2 gap-3 sm:columns-3 sm:gap-5 lg:columns-4"
      }
    >
      {photos.map((photo) => (
        <figure
          key={photo.id}
          data-gallery-photo={photo.id}
          className="mb-3 block w-full break-inside-avoid overflow-hidden bg-surface sm:mb-5"
        >
          <img
            src={photo.src}
            srcSet={photo.srcSet}
            sizes={
              homepage
                ? "(min-width: 1024px) 45vw, (min-width: 640px) 50vw, 100vw"
                : "(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            }
            width={photo.width}
            height={photo.height}
            alt={photo.alt}
            loading="lazy"
            decoding="async"
            className="h-auto w-full"
          />
        </figure>
      ))}
    </div>
  );
}

export function GalleryHome() {
  const album = publishedAlbums[0];
  if (!album) return null;
  const photos = album.photos.filter((photo) => photo.featured).slice(0, 8);
  return (
    <section id="gallery" className="border-border/50 scroll-mt-32 border-y bg-surface/30">
      <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-28">
        <div className="mb-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="THE AWAARA GALLERY"
            title={
              <>
                The night ends.
                <br />
                <span className="text-heat">The memories don't.</span>
              </>
            }
            subtitle="Relive the energy, the music and the moments that made the night unforgettable."
          />
          <Link
            to="/gallery"
            className="inline-flex shrink-0 items-center gap-3 self-start rounded-full border border-border px-6 py-4 text-xs font-bold tracking-[0.15em] uppercase transition-colors hover:border-primary hover:text-primary lg:self-auto"
          >
            Explore Full Gallery <ArrowUpRight size={18} />
          </Link>
        </div>
        <PhotoGrid photos={photos} homepage />
        <div className="mt-3 flex flex-wrap justify-between gap-3 text-xs text-muted-foreground">
          <span>
            {album.title} · {album.dateLabel}
          </span>
          <PhotographerCredit album={album} />
        </div>
      </div>
    </section>
  );
}

export function PhotographerCredit({ album }: { album: GalleryAlbum }) {
  return (
    <a
      href={album.photographerUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="transition-colors hover:text-foreground"
    >
      Photography by {album.photographer}
    </a>
  );
}

export function AlbumPhotos({ album }: { album: GalleryAlbum }) {
  const [limit, setLimit] = useState(24);
  return (
    <>
      <PhotoGrid photos={album.photos.slice(0, limit)} />
      <div className="mt-10 text-center">
        <p className="mb-5 text-sm text-muted-foreground" role="status">
          Showing {Math.min(limit, album.photos.length)} of {album.photos.length} photographs
        </p>
        {limit < album.photos.length && (
          <button
            type="button"
            onClick={() => setLimit((value) => value + 24)}
            className="rounded-full border border-border px-8 py-4 text-xs font-bold tracking-[0.18em] uppercase transition-colors hover:border-primary hover:text-primary"
          >
            Load More
          </button>
        )}
      </div>
    </>
  );
}
