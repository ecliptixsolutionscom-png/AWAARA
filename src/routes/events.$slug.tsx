import { createFileRoute } from "@tanstack/react-router";
import { getEvent } from "@/data/site";
import { EventDetail } from "@/components/site/event-detail";
import { pageMeta, eventJsonLd } from "@/lib/seo";

export const Route = createFileRoute("/events/$slug")({
  head: ({ params }) => {
    const e = getEvent(params.slug);
    if (!e) {
      return {
        meta: [{ title: "Event Not Found | AWAARA" }, { name: "robots", content: "noindex" }],
      };
    }
    const title = e.seoTitle ?? `${e.title} | ${e.city} | AWAARA`;
    const path = `/events/${e.slug}`;
    return {
      meta: pageMeta({
        title,
        description: e.seoDescription ?? e.description,
        path,
        image: `https://awaara.live${e.image}`,
        eventImage: true,
        canonicalUrl: `https://awaara.live${path}`,
        type: "article",
      }),
      links: [{ rel: "canonical", href: `https://awaara.live${path}` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(eventJsonLd(e)),
        },
      ],
    };
  },
  component: EventPage,
});

function EventPage() {
  const { slug } = Route.useParams();
  return <EventDetail slug={slug} />;
}
