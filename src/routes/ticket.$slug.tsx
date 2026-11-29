import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { FloatingWhatsApp } from "@/components/site/whatsapp";
import { TicketPage } from "@/components/site/ticket-page";
import { getEvent, whatsappMessages } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/ticket/$slug")({
  head: ({ params }) => {
    const e = getEvent(params.slug);
    if (!e) {
      return {
        meta: [
          { title: "Tickets — Event Not Found | AWAARA" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const title = `${e.title} Tickets | AWAARA`;
    const path = `/ticket/${e.slug}`;
    return {
      meta: pageMeta({
        title,
        description: e.description,
        path,
        image: `https://awaara.live${e.image}`,
        eventImage: true,
        canonicalUrl: `https://awaara.live/events/${e.slug}`,
      }),
      links: [{ rel: "canonical", href: `https://awaara.live/events/${e.slug}` }],
    };
  },
  component: TicketRoutePage,
});

function TicketRoutePage() {
  const { slug } = Route.useParams();
  return (
    <div className="bg-background text-foreground">
      <Navbar />
      <main>
        <TicketPage slug={slug} />
      </main>
      <Footer />
      <FloatingWhatsApp message={whatsappMessages.general} />
    </div>
  );
}
