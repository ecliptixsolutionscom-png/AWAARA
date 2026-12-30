import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { AlbumPhotos, PhotographerCredit } from "@/components/site/gallery";
import { getAlbum, gallerySchema } from "@/data/gallery";
import { canonical, pageMeta, absoluteUrl } from "@/lib/seo";

export const Route = createFileRoute("/gallery/$slug")({
  loader: ({ params }) => {
    if (!getAlbum(params.slug)) throw notFound();
  },
  head: ({ params }) => {
    const album = getAlbum(params.slug);
    if (!album)
      return {
        meta: [{ title: "Album not found — AWAARA" }, { name: "robots", content: "noindex" }],
      };
    const cover = album.photos.find((photo) => photo.id === album.coverId) ?? album.photos[0]!;
    return {
      meta: pageMeta({
        title: `${album.title} — Photo Gallery | AWAARA`,
        description: `Relive ${album.dateLabel} at ${album.venue}, ${album.location}. Explore ${album.photos.length} photographs by ${album.photographer}.`,
        path: `/gallery/${album.slug}`,
        image: absoluteUrl(cover.full),
      }).map((tag) => {
        if ("property" in tag && tag.property === "og:image:width")
          return { ...tag, content: String(cover.fullWidth) };
        if ("property" in tag && tag.property === "og:image:height")
          return { ...tag, content: String(cover.fullHeight) };
        if ("property" in tag && tag.property === "og:image:alt")
          return { ...tag, content: cover.alt };
        return tag;
      }),
      links: [canonical(`/gallery/${album.slug}`)],
      scripts: [{ type: "application/ld+json", children: JSON.stringify(gallerySchema(album)) }],
    };
  },
  component: AlbumPage,
});

function AlbumPage() {
  const { slug } = Route.useParams();
  const album = getAlbum(slug)!;
  return (
    <div className="bg-background text-foreground">
      <Navbar />
      <main className="mx-auto max-w-[1400px] px-5 pt-40 pb-24 sm:px-8 sm:pt-48">
        <Link
          to="/gallery"
          className="mb-10 inline-flex items-center gap-2 text-xs font-bold tracking-[0.15em] uppercase text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft size={16} />
          All albums
        </Link>
        <p className="eyebrow mb-4">A NIGHT TO REMEMBER</p>
        <h1 className="max-w-4xl text-4xl leading-[0.98] font-extrabold uppercase sm:text-6xl">
          {album.title}
        </h1>
        <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
          <time dateTime={album.date}>{album.dateLabel}</time>
          <span>{album.venue}</span>
          <span>{album.location}</span>
          <span>{album.photos.length} photographs</span>
        </div>
        <div className="mt-6 mb-10 flex flex-wrap justify-between gap-4 border-b border-border pb-6 text-xs text-muted-foreground">
          <PhotographerCredit album={album} />
          <span>A few moments. A whole night to remember.</span>
        </div>
        <AlbumPhotos key={slug} album={album} />
      </main>
      <Footer />
    </div>
  );
}
