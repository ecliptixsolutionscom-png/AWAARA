import { createFileRoute, Outlet, useLocation } from "@tanstack/react-router";
import { canonical, pageMeta } from "@/lib/seo";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { FloatingWhatsApp } from "@/components/site/whatsapp";
import { EventsSection } from "@/components/site/events-section";
import { whatsappMessages } from "@/data/site";

export const Route = createFileRoute("/events")({
  head: ({ matches }) => {
    if (matches.some((match) => match.pathname.startsWith("/events/"))) return {};
    return {
      meta: pageMeta({
        title: "Experiences — AWAARA | Canada's Desi Entertainment Experience",
        description:
          "Discover AWAARA experiences across Canada — live concerts, DJ nights, Bollywood events, Punjabi nights and premium celebrations.",
        path: "/events",
      }),
      links: [canonical("/events")],
    };
  },
  component: EventsPage,
});

function EventsPage() {
  const pathname = useLocation({ select: (location) => location.pathname });
  const detail = pathname.startsWith("/events/");
  return (
    <div className="bg-background text-foreground">
      <Navbar />
      <main className={detail ? "" : "min-h-[80svh] pt-20"}>
        {!detail && <h1 className="sr-only">AWAARA Events & Experiences</h1>}
        {detail ? <Outlet /> : <EventsSection />}
      </main>
      <Footer />
      <FloatingWhatsApp message={whatsappMessages.general} />
    </div>
  );
}
