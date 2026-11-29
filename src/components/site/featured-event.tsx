import { Link } from "@tanstack/react-router";
import { activeEvents, whatsappLink, eventWhatsappMessage, events } from "@/data/site";
import { countdownUnits, selectFeaturedEvent, eventLifecycle } from "@/lib/event-lifecycle";
import { useEventNow } from "@/hooks/use-event-now";
import { GetTicketsCta } from "@/components/site/event-card";
import { WhatsAppIcon } from "@/components/site/whatsapp";
import { Reveal } from "@/components/site/reveal";
import { formatDate } from "@/components/site/event-card";
import heroImg from "@/assets/hero.jpg";

/* ─────────────────────────────────────────────────────────────────────── */
/* COMING SOON — shown when there are no active upcoming events           */
/* ─────────────────────────────────────────────────────────────────────── */

export function ComingSoonSection() {
  return (
    <section id="coming-soon" className="grain relative overflow-hidden border-y border-border/60">
      {/* ── Background: cinematic dark stage / spotlight ── */}
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src={heroImg}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover object-center brightness-[0.25]"
        />
        {/* Deep black gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background/95" />
        {/* Atmospheric spotlight — centre top */}
        <div
          className="absolute inset-x-0 top-0 mx-auto h-[60%] w-[60%]"
          style={{
            background:
              "radial-gradient(ellipse at 50% 0%, oklch(0.58 0.22 26 / 22%) 0%, oklch(0.7 0.19 45 / 8%) 45%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
        {/* Animated slow light sweep */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.7 0.19 45) 0%, transparent 50%, oklch(0.58 0.22 26) 100%)",
            animation: "coming-soon-sweep 8s ease-in-out infinite alternate",
          }}
        />
      </div>

      {/* ── Content ── */}
      <div className="relative mx-auto max-w-[1400px] px-5 py-28 text-center sm:px-8 sm:py-40 lg:py-52">
        <Reveal>
          <p className="eyebrow text-primary/80 mb-8 tracking-[0.36em]">Next Up</p>
          <h2 className="text-[clamp(2.8rem,14vw,7rem)] leading-[0.86] font-extrabold uppercase">
            The next night
            <br />
            <span className="text-heat">is coming.</span>
          </h2>
          <p className="text-muted-foreground mx-auto mt-8 max-w-lg text-base leading-relaxed sm:text-lg">
            We're working behind the scenes on our next AWAARA experience.
          </p>
          <p className="text-muted-foreground/60 mt-4 text-xs font-semibold tracking-[0.28em] uppercase">
            New Artists&nbsp;•&nbsp;New Cities&nbsp;•&nbsp;New Energy
          </p>

          <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              to="/"
              hash="newsletter"
              className="bg-heat text-primary-foreground glow rounded-full px-10 py-4 text-xs font-bold tracking-[0.22em] uppercase transition-transform duration-300 hover:scale-[1.03]"
            >
              Join the AWAARA List
            </Link>
          </div>
        </Reveal>
      </div>

      {/* Inline keyframe for light sweep */}
      <style>{`
        @keyframes coming-soon-sweep {
          from { transform: translateX(-10%) scaleX(0.9); opacity: 0.04; }
          to   { transform: translateX(10%) scaleX(1.1); opacity: 0.09; }
        }
      `}</style>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────── */
/* FEATURED EVENT — shown when activeEvents.length > 0                   */
/* ─────────────────────────────────────────────────────────────────────── */

export function FeaturedEvent() {
  const now = useEventNow();
  const e = selectFeaturedEvent(activeEvents, now);
  if (!e) return <ComingSoonSection />;
  const units = countdownUnits(e.startDate!, now ?? Date.parse(e.startDate!));
  const state = eventLifecycle(e, now);

  return (
    <section id="featured-event" className="border-border/60 border-y">
      <div className="mx-auto grid max-w-[1400px] items-stretch gap-0 lg:grid-cols-2">
        <Reveal className="relative flex items-center bg-background">
          <img
            src={e.image}
            alt={e.posterAlt ?? `${e.title} featured event poster`}
            loading="lazy"
            width={1200}
            height={1600}
            className="h-auto w-full object-contain"
          />
        </Reveal>

        <Reveal className="flex flex-col justify-center px-5 py-14 sm:px-10 lg:py-20" delay={80}>
          <p className="eyebrow mb-5">Featured Event</p>
          <h2 className="break-words text-[clamp(2rem,9vw,3.75rem)] leading-[0.95] font-extrabold uppercase">
            AWAARA PRESENTS:
            <br />
            {e.title.replace(/^AWAARA Presents: /, "")}
          </h2>
          <p className="text-muted-foreground mt-5 text-sm tracking-[0.12em] uppercase">
            {formatDate(e.date)} • {e.city} • {e.venue.replace(" Bar & Lounge", "")}
          </p>
          <p className="text-muted-foreground mt-5 max-w-xl leading-relaxed">{e.description}</p>
          <p className="text-gold mt-5 text-sm font-semibold tracking-[0.18em] uppercase">
            {e.specialGuest ?? e.artists.join(" • ")}
          </p>
          {e.specialGuest && (
            <p className="text-gold mt-2 text-sm">{e.artists.slice(1).join(" • ")}</p>
          )}
          {e.highlight && <p className="eyebrow mt-4 leading-relaxed">{e.highlight}</p>}

          {state === "live" ? (
            <p role="status" className="text-gold mt-9 font-semibold uppercase">
              Event in progress
            </p>
          ) : (
            <div
              aria-label="Countdown to event"
              className="mt-9 grid max-w-md grid-cols-2 gap-3 min-[420px]:grid-cols-4"
            >
              {units.map((u) => (
                <div
                  key={u.label}
                  className="border-border/70 bg-surface rounded-lg border px-2 py-4 text-center"
                >
                  <p className="font-display text-2xl font-extrabold tabular-nums sm:text-3xl">
                    {now === null ? "—" : String(u.value).padStart(2, "0")}
                  </p>
                  <p className="text-muted-foreground mt-1 text-[0.6rem] tracking-[0.18em] uppercase">
                    {u.label}
                  </p>
                </div>
              ))}
            </div>
          )}
          <p className="text-muted-foreground mt-3 text-xs">
            {e.time} • {e.timezone}
          </p>

          <div className="mt-9 flex flex-col flex-wrap gap-3 sm:flex-row">
            <GetTicketsCta
              event={e}
              className="bg-heat text-primary-foreground rounded-full px-8 py-4 text-center text-xs font-bold tracking-[0.22em] uppercase transition-transform duration-300 hover:scale-[1.03]"
            />
            <a
              href={whatsappLink(eventWhatsappMessage(e))}
              target="_blank"
              rel="noopener noreferrer"
              className="border-border/70 hover:bg-surface-2 inline-flex items-center justify-center gap-2 rounded-full border px-8 py-4 text-xs font-bold tracking-[0.22em] uppercase transition-colors"
            >
              <WhatsAppIcon className="h-4 w-4" /> WhatsApp Us
            </a>
            <Link
              to="/events/$slug"
              params={{ slug: e.slug }}
              className="text-muted-foreground hover:text-foreground inline-flex items-center justify-center px-2 py-4 text-xs font-bold tracking-[0.22em] uppercase transition-colors"
            >
              Details
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* Re-export for backward-compat with any other import */
export { events };
