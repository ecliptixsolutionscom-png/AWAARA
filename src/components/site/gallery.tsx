import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check, Download } from "lucide-react";
import { photoFilename } from "@/lib/gallery-download";
import { publishedAlbums, type GalleryAlbum, type GalleryPhoto } from "@/data/gallery";
import { SectionHeading } from "./reveal";

export function PhotoGrid({
  photos,
  homepage = false,
  selected,
  onToggle,
  disabled = false,
}: {
  photos: GalleryPhoto[];
  homepage?: boolean;
  selected?: Set<string>;
  onToggle?: (id: string) => void;
  disabled?: boolean;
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
          className="relative mb-3 block w-full break-inside-avoid overflow-hidden bg-surface sm:mb-5"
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
          {onToggle && (
            <button
              type="button"
              aria-label={`Select photograph: ${photo.alt}`}
              aria-pressed={selected?.has(photo.id) ?? false}
              disabled={disabled}
              onClick={() => onToggle(photo.id)}
              className={`absolute inset-0 z-10 cursor-pointer transition-shadow focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-primary disabled:cursor-wait ${selected?.has(photo.id) ? "ring-primary ring-4 ring-inset" : "hover:ring-2 hover:ring-white/40 hover:ring-inset"}`}
            >
              {selected?.has(photo.id) && (
                <span
                  aria-hidden="true"
                  className="absolute top-3 left-3 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground shadow"
                >
                  <Check size={18} />
                </span>
              )}
            </button>
          )}
          <a
            href={photo.full}
            download={photoFilename(photo)}
            aria-label={`Download photograph: ${photo.alt}`}
            title="Download photo"
            className="absolute right-3 bottom-3 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/70 text-white transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
          >
            <Download size={18} />
          </a>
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
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const controller = useRef<AbortController | null>(null);
  useEffect(() => () => controller.current?.abort(), []);
  const toggle = (id: string) =>
    setSelected((previous) => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  const download = async () => {
    if (!selected.size || controller.current) return;
    const abort = new AbortController();
    controller.current = abort;
    setBusy(true);
    setError("");
    setMessage("Preparing selected photos…");
    const photos = album.photos.filter((photo) => selected.has(photo.id));
    try {
      const { downloadSelectedPhotos } = await import("@/lib/gallery-download");
      await downloadSelectedPhotos(photos, album.slug, abort.signal, (done) =>
        setMessage(`Preparing ${done} of ${photos.length} photos…`),
      );
      setSelected(new Set());
      setMessage(`Your ZIP download has started (${photos.length} photos).`);
    } catch (cause) {
      if (abort.signal.aborted) setMessage("Download cancelled.");
      else {
        setMessage("");
        setError(cause instanceof Error ? cause.message : "Download failed. Please try again.");
      }
    } finally {
      controller.current = null;
      setBusy(false);
    }
  };
  return (
    <>
      <div className="sticky top-[104px] z-30 mb-7 border border-border bg-background/95 p-4 backdrop-blur sm:top-[120px]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm">
            <strong>{selected.size} selected</strong>
            <span className="ml-3 text-muted-foreground">Click or tap photos to select them.</span>
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={!selected.size || busy}
              onClick={() => {
                setSelected(new Set());
                setMessage("");
                setError("");
              }}
              className="min-h-10 px-3 text-xs font-semibold uppercase disabled:opacity-40"
            >
              Clear Selection
            </button>
            <button
              type="button"
              onClick={download}
              disabled={!selected.size || busy}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 py-3 text-xs font-bold tracking-wide text-primary-foreground uppercase disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Download size={16} />
              {busy
                ? "Preparing ZIP…"
                : `Download Selected${selected.size ? ` (${selected.size})` : ""}`}
            </button>
            {busy && (
              <button
                type="button"
                onClick={() => controller.current?.abort()}
                className="min-h-10 px-3 text-xs uppercase"
              >
                Cancel
              </button>
            )}
          </div>
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {message}
        </p>
        {error && (
          <p role="alert" className="mt-2 text-sm text-primary">
            {error}
          </p>
        )}
      </div>
      <PhotoGrid
        photos={album.photos.slice(0, limit)}
        selected={selected}
        onToggle={toggle}
        disabled={busy}
      />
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
