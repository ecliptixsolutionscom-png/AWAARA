import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { activeEvents } from "@/data/site";

const links = [
  { label: "Home", to: "/", hash: "top" },
  { label: "Experiences", to: "/", hash: "experiences" },
  { label: "Gallery", to: "/gallery", hash: undefined },
  { label: "About", to: "/", hash: "about" },
  { label: "FAQ", to: "/", hash: "faq" },
  { label: "Contact", to: "/", hash: "contact" },
] as const;

/** True when there is at least one published event in the data */

import { selectFeaturedEvent } from "@/lib/event-lifecycle";
import { useEventNow } from "@/hooks/use-event-now";

export function Navbar() {
  const featured = selectFeaturedEvent(activeEvents, useEventNow());
  const hasActiveEvents = Boolean(featured);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "bg-background/80 border-b backdrop-blur-xl" : "border-b border-transparent",
      )}
    >
      <nav className="mx-auto flex h-[104px] max-w-[1400px] items-center justify-between px-5 py-3 sm:h-[120px] sm:px-8">
        <Link to="/" className="flex shrink-0 items-center" aria-label="AWAARA — home">
          <img
            src="/brand/awaara-logo-gold.png"
            alt="AWAARA"
            width={900}
            height={553}
            className="h-20 w-auto max-w-[160px] object-contain sm:h-24 sm:max-w-[190px]"
          />
        </Link>

        <ul className="hidden items-center gap-9 lg:flex">
          {links.map((l) => (
            <li key={l.label}>
              <Link
                to={l.to}
                {...(l.hash ? { hash: l.hash } : {})}
                className="text-muted-foreground hover:text-foreground text-xs font-semibold tracking-[0.18em] uppercase transition-colors"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          {/* Show Tickets CTA only when active events exist */}
          {hasActiveEvents ? (
            <a
              href={featured?.ticketUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-heat text-primary-foreground hidden rounded-full px-6 py-2.5 text-xs font-bold tracking-[0.2em] uppercase transition-transform duration-300 hover:scale-[1.04] sm:inline-block"
            >
              Tickets
            </a>
          ) : (
            <Link
              to="/"
              hash="newsletter"
              className="bg-heat text-primary-foreground hidden rounded-full px-6 py-2.5 text-xs font-bold tracking-[0.2em] uppercase transition-transform duration-300 hover:scale-[1.04] sm:inline-block"
            >
              Join the List
            </Link>
          )}
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="border-border/70 flex h-10 w-10 items-center justify-center rounded-full border lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <div
        className={cn(
          "bg-background/98 border-border/60 fixed inset-x-0 top-[104px] z-40 max-h-[calc(100svh-104px)] overflow-y-auto border-t px-5 py-5 shadow-2xl backdrop-blur-2xl transition-all duration-300 sm:top-[120px] sm:max-h-[calc(100svh-120px)] sm:px-8 lg:hidden",
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-4 opacity-0",
        )}
        inert={!open}
        aria-hidden={!open}
      >
        {/* Mobile menu logo */}
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="mb-3 block"
          aria-label="AWAARA — home"
        >
          <img
            src="/brand/awaara-logo-gold.png"
            alt="AWAARA"
            width={900}
            height={553}
            className="h-20 w-auto object-contain sm:h-24"
          />
        </Link>
        {links.map((l, i) => (
          <Link
            key={l.label}
            to={l.to}
            {...(l.hash ? { hash: l.hash } : {})}
            onClick={() => setOpen(false)}
            style={{ transitionDelay: `${i * 40}ms` }}
            className="font-display border-border/40 block border-b py-3.5 text-2xl leading-none font-extrabold uppercase sm:text-3xl"
          >
            {l.label}
          </Link>
        ))}
        {hasActiveEvents ? (
          <a
            href={featured?.ticketUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="bg-heat text-primary-foreground mt-6 block w-full rounded-full px-6 py-4 text-center text-sm font-bold tracking-[0.22em] uppercase sm:max-w-xs"
          >
            Get Tickets
          </a>
        ) : (
          <Link
            to="/"
            hash="newsletter"
            onClick={() => setOpen(false)}
            className="bg-heat text-primary-foreground mt-6 block w-full rounded-full px-6 py-4 text-center text-sm font-bold tracking-[0.22em] uppercase sm:max-w-xs"
          >
            Join the List
          </Link>
        )}
      </div>
    </header>
  );
}
