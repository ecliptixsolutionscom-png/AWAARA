import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { PhotographerCredit } from "@/components/site/gallery";
import { publishedAlbums, gallerySchema } from "@/data/gallery";
import { canonical, pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/gallery/")({
  head: () => ({
    meta: pageMeta({
      title: "The AWAARA Gallery — Event Photos & Memories",
      description:
        "The night ends. The memories don't. Explore AWAARA event albums, nightlife photography and unforgettable moments from Calgary and across Canada.",
      path: "/gallery",
    }),
    links: [canonical("/gallery")],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(gallerySchema()) }],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  return (
    <div className="bg-background text-foreground">
      <Navbar />
      <main className="mx-auto min-h-[70svh] max-w-[1400px] px-5 pt-40 pb-24 sm:px-8 sm:pt-48">
        <p className="eyebrow mb-5">THE AWAARA GALLERY</p>
        <h1 className="max-w-4xl text-5xl leading-[0.95] font-extrabold uppercase sm:text-7xl">
          The night ends.
          <br />
          <span className="text-heat">The memories don't.</span>
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Relive the energy, the music and the moments that made the night unforgettable.
        </p>
        <div className="mt-14 flex items-center justify-between border-y border-border py-5">
          <h2 className="eyebrow">Event albums</h2>
          <p className="text-xs text-muted-foreground">
            {publishedAlbums.length} {publishedAlbums.length === 1 ? "night" : "nights"} to relive
          </p>
        </div>
        <div className="mt-8 grid gap-10 md:grid-cols-2">
          {publishedAlbums.map((album) => {
            const cover =
              album.photos.find((photo) => photo.id === album.coverId) ?? album.photos[0]!;
            return (
              <article key={album.slug} className="group">
                <Link
                  to="/gallery/$slug"
                  params={{ slug: album.slug }}
                  className="block overflow-hidden bg-surface"
                  aria-label={`View album: ${album.title}`}
                >
                  <img
                    src={cover.src}
                    srcSet={cover.srcSet}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    alt={cover.alt}
                    width={cover.width}
                    height={cover.height}
                    className="h-auto w-full transition-[filter] duration-500 group-hover:brightness-110"
                  />
                </Link>
                <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs tracking-wide text-muted-foreground">
                  <time dateTime={album.date}>{album.dateLabel}</time>
                  <span>{album.location}</span>
                  <span>{album.photos.length} photographs</span>
                </div>
                <h3 className="mt-3 text-2xl leading-tight font-extrabold uppercase sm:text-3xl">
                  {album.title}
                </h3>
                <p className="mt-3 text-sm text-muted-foreground">{album.venue}</p>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-5 border-t border-border pt-5 text-xs text-muted-foreground">
                  <PhotographerCredit album={album} />
                  <Link
                    to="/gallery/$slug"
                    params={{ slug: album.slug }}
                    className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.15em] uppercase text-foreground hover:text-primary"
                  >
                    View Album <ArrowUpRight size={18} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </main>
      <Footer />
    </div>
  );
}
