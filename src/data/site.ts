import heroImg from "@/assets/hero.jpg";
import event1 from "@/assets/event-1.jpg";
import event2 from "@/assets/event-2.jpg";
import event3 from "@/assets/event-3.jpg";
import event4 from "@/assets/event-4.jpg";
import christmasPoster from "@/assets/ugly-sweater-christmas-party-2026.webp";
import type { EventLifecycle } from "@/lib/event-lifecycle";
import bollywoodBash from "@/assets/bollywood-bash.jpg";
import artist1 from "@/assets/artist-1.jpg";
import artist2 from "@/assets/artist-2.jpg";
import artist3 from "@/assets/artist-3.jpg";
import vipImg from "@/assets/vip.jpg";
import gallery1 from "@/assets/gallery-1.jpg";

/* ------------------------------------------------------------------ */
/* Brand / contact configuration — replace with the client's real data */
/* ------------------------------------------------------------------ */

const contactNumber = "18258822993";

export const contactConfig = {
  phoneDisplay: "+1 (825) 882-2993",
  phoneInternational: `+${contactNumber}`,
  phoneHref: `tel:+${contactNumber}`,
  whatsappNumber: contactNumber,
  whatsappUrl: `https://wa.me/${contactNumber}`,
};

export const brand = {
  name: "AWAARA",
  tagline: "Canada's Desi Entertainment Experience",
  whatsappNumber: contactConfig.whatsappNumber,
  email: "info@awaara.live",
  phone: contactConfig.phoneDisplay,
  instagram: "https://instagram.com/",
  instagramHandle: "@awaara.live",
  facebook: "https://facebook.com/",
  youtube: "https://youtube.com/",
  tiktok: "https://tiktok.com/",
};

export function whatsappLink(message: string) {
  return `${contactConfig.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export const whatsappMessages = {
  general: "Hi AWAARA! I'd like to know more about your upcoming events and ticket bookings.",
  vip: "Hi! I'd like to book a VIP table. Can you share packages and pricing?",
  private: "Hi! I'd like to plan a private / corporate event with you.",
  event: (title: string) => `Hi! I'd like more details about ${title}.`,
};

/* ------------------------------------------------------------------ */
/* Events                                                              */
/* ------------------------------------------------------------------ */

export const categories = [
  "All",
  "Concerts",
  "DJ Nights",
  "Bollywood",
  "Punjabi",
  "Festivals",
  "Special Events",
] as const;

export type Category = (typeof categories)[number];

export type TicketStatus = "available" | "low" | "sold-out" | "coming-soon" | "request";

export type TicketTier = {
  id: string;
  name: string;
  /** Numeric price in CAD. Use 0 with `fromPrice` for request-only tiers. */
  amount: number;
  currency: "CAD";
  /** Display-only price string, e.g. "From $399 CAD" for table tiers. */
  fromPrice?: string;
  description: string;
  status: TicketStatus;
  /** Request-only tiers (VIP tables) open an inquiry form instead of checkout. */
  requestOnly?: boolean;
  benefits: string[];
};

/** Service fee applied to internal checkout subtotals. */
export const serviceFeeRate = 0.08;

export function formatCad(amount: number) {
  return `$${amount.toFixed(2)} CAD`;
}

export const ticketStatusLabel: Record<TicketStatus, string> = {
  available: "Available",
  low: "Low availability",
  "sold-out": "Sold out",
  "coming-soon": "Coming soon",
  request: "By request",
};

export type EventItem = {
  subtitle?: string;
  startDate?: string;
  endDate?: string;
  timezone?: string;
  lifecycle?: EventLifecycle;
  ticketAvailability?: "on-sale" | "sold-out" | "unavailable";
  specialGuest?: string;
  highlight?: string;
  posterAlt?: string;
  seoTitle?: string;
  seoDescription?: string;
  id: string;
  title: string;
  slug: string;
  date: string; // ISO
  time: string;
  city: string;
  province: string;
  country: string;
  venue: string;
  address: string;
  category: Exclude<Category, "All">;
  description: string;
  longDescription: string;
  image: string;
  artists: string[];
  /** Optional external ticketing provider. Empty string = use internal checkout. */
  ticketUrl: string;
  status: "On Sale" | "Selling Fast" | "Few Left" | "Sold Out";
  featured: boolean;
  dressCode: string;
  ageRequirement: string;
  tickets: TicketTier[];
  /**
   * Optional dedicated hero background photo — a real photograph used for the
   * event-detail and ticket-page hero sections. When set, this takes priority
   * over `image` (which may be a designed poster/artwork) in those hero contexts.
   * Falls back to `image` if not provided.
   */
  heroImage?: string;
  /**
   * CSS object-position for the hero image — controls which part of the image
   * is visible when cropped to a wide landscape hero.
   * Defaults to "center 20%" if omitted.
   */
  heroPosition?: string;
};

const baseTickets: TicketTier[] = [
  {
    id: "early-bird",
    name: "Early Bird",
    amount: 29.99,
    currency: "CAD",
    description: "Limited early access at the lowest price tier.",
    status: "low",
    benefits: ["General entry", "Lowest price tier", "Transferable"],
  },
  {
    id: "general",
    name: "General Admission",
    amount: 39.99,
    currency: "CAD",
    description: "Standard entry to the main floor.",
    status: "available",
    benefits: ["General entry", "Coat check access", "Standing floor"],
  },
  {
    id: "vip",
    name: "VIP",
    amount: 79.99,
    currency: "CAD",
    description: "Priority entry and lounge access.",
    status: "available",
    benefits: ["Priority entry", "VIP lounge access", "Dedicated bar", "Welcome drink"],
  },
  {
    id: "vip-table",
    name: "VIP Table",
    amount: 399,
    currency: "CAD",
    fromPrice: "From $399 CAD",
    description: "Reserved table service for your group.",
    status: "request",
    requestOnly: true,
    benefits: [
      "Premium table",
      "Priority entry",
      "Dedicated service",
      "Premium seating",
      "Event access",
    ],
  },
];

export const events: EventItem[] = [
  {
    id: "ugly-sweater-christmas-party-2026",
    slug: "ugly-sweater-christmas-party-2026",
    title: "AWAARA Presents: Ugly Sweater Christmas Party",
    subtitle: "Bollywood Christmas",
    date: "2026-12-25",
    startDate: "2026-12-25T21:30:00-07:00",
    endDate: "2026-12-26T02:00:00-07:00",
    timezone: "America/Edmonton",
    time: "9:30 PM – 2:00 AM",
    city: "Calgary",
    province: "Alberta",
    country: "Canada",
    venue: "LVL THREE Bar & Lounge",
    address: "818 16 Ave SW, Calgary, AB",
    category: "Bollywood",
    description:
      "This Christmas, turn up the festive energy with Bollywood beats, unforgettable party vibes and a special Santa Claus appearance at LVL THREE, Calgary. Put on your ugliest Christmas sweater and celebrate with your crew!",
    longDescription: `\u{1F384}\u{1F525} CALGARY, IT’S TIME TO GET FESTIVE! \u{1F525}\u{1F384}

This Christmas, we're turning up the heat with the UGLY SWEATER CHRISTMAS PARTY at LVL THREE! \u{1F385}\u{1F381}

Get ready for a night of Bollywood beats, Christmas vibes, and non-stop partying!

\u{1F3A7} SPECIAL GUEST DJ ALFAA – ALL THE WAY FROM TORONTO!

ON THE DECKS:
\u{1F525} DJ SESHA
\u{1F525} DJ DROPZONE

\u{1F385} SPECIAL SANTA CLAUS APPEARANCE! Come celebrate Christmas with Santa and make the night even more memorable!

\u{1F4C5} DECEMBER 25, 2026
\u23F0 DOORS OPEN: 9:30 PM – 2:00 AM (December 26, America/Edmonton)
\u{1F4CD} LVL THREE BAR & LOUNGE
818 16 Ave SW, Calgary, AB

\u{1F39F}\uFE0F Tickets available on Eventbrite!

\u{1F9E5} Put on your ugliest Christmas sweater, bring your crew, and get ready for an unforgettable Bollywood Christmas night!

One night. Three DJs. Santa in the house. Let's make it legendary! \u{1F385}\u{1F525}

#LVLThree #UglySweaterParty #BollywoodChristmas #DJAlfaa #SantaIsComing #CalgaryEvents #CalgaryNightlife #YYC`,
    image: christmasPoster,
    posterAlt:
      "AWAARA Ugly Sweater Christmas Party – Bollywood Christmas, December 25, 2026 at LVL THREE Calgary, featuring DJ ALFAA from Toronto, DJ SESHA and DJ DROPZONE",
    specialGuest: "Special Guest DJ ALFAA – From Toronto",
    artists: ["DJ ALFAA", "DJ SESHA", "DJ DROPZONE"],
    highlight: "Special Santa Claus Appearance",
    ticketUrl:
      "https://www.eventbrite.ca/e/ugly-sweater-christmas-party-bollywood-christmas-tickets-2005586698805",
    status: "On Sale",
    lifecycle: "upcoming",
    ticketAvailability: "on-sale",
    featured: true,
    dressCode: "",
    ageRequirement: "",
    tickets: [],
    seoTitle: "Ugly Sweater Christmas Party Calgary 2026 | AWAARA",
    seoDescription:
      "Celebrate Bollywood Christmas in Calgary on December 25, 2026, at LVL THREE with DJ Alfaa, DJ Sesha, DJ Dropzone and a special Santa Claus appearance. Book tickets on Eventbrite.",
  },
  /* ── REAL CONFIRMED EVENT ──────────────────────────────────────────── */
  {
    id: "bollywood-bash-oct-2026",
    title: "AWAARA Presents: Bollywood Bash",
    slug: "bollywood-bash",
    date: "2026-10-11",
    time: "9:00 PM onwards",
    city: "Calgary",
    province: "Alberta",
    country: "Canada",
    venue: "Ice Lounge",
    address: "850 16 Ave SW, Calgary, AB T2R 0S9",
    category: "Bollywood",
    description:
      "The long weekend just got louder. AWAARA brings Bollywood Hits, Desi Beats and all-night energy to Ice Lounge, Calgary.",
    longDescription:
      "DJ Sandy and DJ Guri take over Ice Lounge for a night of Bollywood Hits, Desi Beats and Commercial Top 40s. Dress up, show up and let the long weekend do the rest. Tickets available on Eventbrite — do not miss this one.",
    image: bollywoodBash,
    artists: ["DJ Sandy", "DJ Guri"],
    ticketUrl: "",
    status: "On Sale",
    featured: false,
    lifecycle: "completed",
    ticketAvailability: "unavailable",
    timezone: "America/Edmonton",
    startDate: "2026-10-11T21:00:00-06:00",
    dressCode: "Smart night out.",
    ageRequirement: "18+ with valid government photo ID",
    tickets: [], // External ticketing via Eventbrite — no internal tiers needed
    heroImage: bollywoodBash,
    heroPosition: "center top",
  },
  /* ── PLACEHOLDER CATALOGUE (not active — kept for dev/routing only) ── */
  {
    id: "1",
    title: "Ignite the Night",
    slug: "ignite-the-night",
    date: "2026-09-26",
    time: "10:00 PM – 3:00 AM",
    city: "Toronto",
    province: "Ontario",
    country: "Canada",
    venue: "REBEL Warehouse",
    address: "11 Polson St, Toronto, ON",
    category: "DJ Nights",
    description:
      "Canada's biggest desi club night returns with a triple-deck takeover, laser rigs and a sound system built for bass.",
    longDescription:
      "Three rooms, three sounds, one night. Ignite the Night brings together Toronto's sharpest desi selectors for a warehouse takeover with a full laser and CO2 production.",
    image: event1,
    artists: ["DJ RAAVI", "Simar Kaur", "Noor Bains"],
    ticketUrl: "",
    status: "Selling Fast",
    featured: false,
    dressCode: "Smart night out. No athletic wear.",
    ageRequirement: "19+ with valid government photo ID",
    tickets: baseTickets,
    heroImage: heroImg,
    heroPosition: "center center",
  },
  {
    id: "2",
    title: "Punjabi Live: Pind Sessions",
    slug: "punjabi-live-pind-sessions",
    date: "2026-10-11",
    time: "8:00 PM – 1:00 AM",
    city: "Vancouver",
    province: "British Columbia",
    country: "Canada",
    venue: "Queen Elizabeth Theatre",
    address: "630 Hamilton St, Vancouver, BC",
    category: "Punjabi",
    description:
      "A full live band, dhol section and a headline vocalist bringing folk and modern Punjabi together on one stage.",
    longDescription: "Pind Sessions is our live concert series built around Punjabi songwriting.",
    image: event2,
    artists: ["Noor Bains", "The Pind Collective"],
    ticketUrl: "",
    status: "On Sale",
    featured: false,
    dressCode: "Anything you can dance in.",
    ageRequirement: "All ages until 11 PM, 19+ after",
    tickets: baseTickets,
    heroPosition: "center 10%",
  },
  {
    id: "3",
    title: "Skyline Rooftop Party",
    slug: "skyline-rooftop-party",
    date: "2026-08-29",
    time: "7:00 PM – 2:00 AM",
    city: "Toronto",
    province: "Ontario",
    country: "Canada",
    venue: "Lavelle Rooftop",
    address: "627 King St W, Toronto, ON",
    category: "Special Events",
    description:
      "Sunset to skyline. Open-air decks, a golden-hour set and the city lit up behind the DJ booth.",
    longDescription: "Our summer rooftop series takes over one of the city's best terraces.",
    image: event3,
    artists: ["DJ RAAVI", "Kabir Sound System"],
    ticketUrl: "",
    status: "Few Left",
    featured: false,
    dressCode: "Rooftop chic.",
    ageRequirement: "19+ with valid government photo ID",
    tickets: baseTickets,
    heroPosition: "center 35%",
  },
  {
    id: "4",
    title: "Bollywood Masquerade",
    slug: "bollywood-masquerade",
    date: "2026-11-15",
    time: "9:00 PM – 2:30 AM",
    city: "Calgary",
    province: "Alberta",
    country: "Canada",
    venue: "The Grand Ballroom",
    address: "608 1 St SW, Calgary, AB",
    category: "Bollywood",
    description:
      "Gold, velvet and confetti. A themed Bollywood ball with live percussion, dancers and a midnight showcase.",
    longDescription:
      "A themed ballroom night with masks, live percussion and a choreographed dance showcase at midnight.",
    image: event4,
    artists: ["Simar Kaur", "DJ Meher"],
    ticketUrl: "",
    status: "On Sale",
    featured: false,
    dressCode: "Black tie with a mask. Masks available at the door.",
    ageRequirement: "19+ with valid government photo ID",
    tickets: baseTickets,
    heroPosition: "center 20%",
  },
];

/**
 * ACTIVE EVENTS — the subset of events currently being promoted on the website.
 *
 * Add confirmed real events here to enter EVENT MODE (events grid + featured section shown).
 * Set to [] to return to EVERGREEN/coming-soon mode.
 *
 * Each event must have a unique slug and a ticketUrl pointing to the
 * relevant Eventbrite (or other provider) page for that specific event.
 */
export const activeEvents: EventItem[] = [
  events.find((e) => e.slug === "ugly-sweater-christmas-party-2026")!,
  events.find((e) => e.slug === "bollywood-bash")!,
];

export function eventWhatsappMessage(event: EventItem) {
  return event.slug === "ugly-sweater-christmas-party-2026"
    ? "Hi AWAARA! I'm interested in the Ugly Sweater Christmas Party on December 25, 2026, at LVL THREE, Calgary. Could you please share more details?"
    : whatsappMessages.event(event.title);
}

export function getEvent(slug: string) {
  return events.find((e) => e.slug === slug);
}

/* ------------------------------------------------------------------ */
/* Artists, cities, gallery, testimonials, FAQ                         */
/* ------------------------------------------------------------------ */

export const artists = [
  {
    name: "DJ RAAVI",
    genre: "Desi Bass / House",
    city: "Toronto, CA",
    image: artist1,
    instagram: brand.instagram,
  },
  {
    name: "Simar Kaur",
    genre: "Bollywood Vocals",
    city: "Mumbai, IN",
    image: artist2,
    instagram: brand.instagram,
  },
  {
    name: "Noor Bains",
    genre: "Punjabi Live",
    city: "Vancouver, CA",
    image: artist3,
    instagram: brand.instagram,
  },
];

export const experiences = [
  {
    title: "Live Concerts",
    copy: "Live artists. Massive energy. Unforgettable nights.",
    image: event2,
  },
  {
    title: "DJ Nights",
    copy: "Desi beats, house, Bollywood and high-energy nightlife.",
    image: event1,
  },
  {
    title: "Cultural Experiences",
    copy: "Celebrating the music, culture and community that bring us together.",
    image: event4,
  },
  {
    title: "Private Events",
    copy: "Premium celebrations, university nights, corporate events and private experiences.",
    image: vipImg,
  },
];

export const stats = [
  { value: 50, suffix: "K+", label: "Attendees" },
  { value: 100, suffix: "+", label: "Events" },
  { value: 25, suffix: "+", label: "Artists" },
  { value: 10, suffix: "+", label: "Cities" },
];

export const cities = [{ name: "Calgary", events: 0 }];

export const gallery = [
  { src: gallery1, alt: "Packed dancefloor lit by orange stage beams", location: "Toronto" },
  { src: event1, alt: "DJ performing to a full club room", location: "Toronto" },
  {
    src: heroImg,
    alt: "Concert crowd with hands raised in red stage light",
    location: "Vancouver",
  },
  {
    src: event3,
    alt: "Rooftop party with the Toronto skyline behind the crowd",
    location: "Toronto",
  },
  { src: event4, alt: "Confetti falling over a themed ballroom party", location: "Calgary" },
  { src: event2, alt: "Punjabi vocalist and dhol player performing live", location: "Vancouver" },
];

export const heroImage = heroImg;
export const vipImage = vipImg;

/**
 * Hero carousel slides — fully static, no Ken Burns / zoom applied.
 * Each slide has an image, an accessible alt, and an optional accent label
 * shown as a small eyebrow above the hero headline.
 */
export const heroSlides = [
  {
    image: heroImg,
    alt: "Concert crowd with hands raised under red stage lights at a Toronto nightclub",
    accent: "",
    heroPosition: "center center",
  },
  {
    image: event3,
    alt: "Rooftop party with the Toronto skyline and CN Tower glowing at night",
    accent: "Rooftop · Premium Nightlife",
    heroPosition: "center top",
  },
  {
    image: event1,
    alt: "DJ performing to a packed dancefloor with laser rigs and a desi crowd",
    accent: "DJ Nights · Desi Bass",
    heroPosition: "center top",
  },
  {
    image: event4,
    alt: "Confetti raining over a themed Bollywood ballroom with masked guests",
    accent: "Bollywood · Special Events",
    heroPosition: "center top",
  },
  {
    image: event2,
    alt: "Punjabi vocalist and live band performing on a production-grade stage",
    accent: "Live Music · Punjabi",
    heroPosition: "center top",
  },
] as const;

export const testimonials = [
  {
    quote:
      "Best desi night I've been to in Canada, full stop. The production genuinely felt like a festival, not a club night.",
    name: "Aman S.",
    city: "Toronto",
    event: "Ignite the Night",
  },
  {
    quote:
      "We booked a VIP table for my sister's birthday. The host looked after us all night and the sparklers came out at exactly the right moment.",
    name: "Priya M.",
    city: "Calgary",
    event: "Bollywood Masquerade",
  },
  {
    quote:
      "The live band on Pind Sessions was unreal. Three generations of my family were on their feet.",
    name: "Harjit G.",
    city: "Vancouver",
    event: "Punjabi Live",
  },
  {
    quote:
      "Tickets, entry, coat check, everything was smooth. You can tell these people have run a hundred of these.",
    name: "Zoya K.",
    city: "Ottawa",
    event: "Skyline Rooftop Party",
  },
];

export const faqs = [
  {
    q: "Where can I buy tickets?",
    a: "Use the Get Tickets button on the relevant event page. Event-specific details are provided on the individual event page.",
  },
  {
    q: "Are tickets refundable?",
    a: "Refund rules depend on the specific event and ticket provider. Event-specific details are provided on the individual event page.",
  },
  {
    q: "How do I receive my ticket?",
    a: "Ticket delivery depends on the checkout provider used for the event. Event-specific details are provided on the individual event page.",
  },
  {
    q: "What happens if an event is cancelled?",
    a: "Cancellation instructions are shared through the official event or ticketing channel. Event-specific details are provided on the individual event page.",
  },
  {
    q: "Are events 19+ / age restricted?",
    a: "Many nightlife events are 19+, but age rules vary. Event-specific details are provided on the individual event page.",
  },
  {
    q: "What ID is required?",
    a: "For age-restricted events, bring valid government-issued photo ID. Event-specific details are provided on the individual event page.",
  },
  {
    q: "Can I transfer my ticket?",
    a: "Transfer rules depend on the event and ticket provider. Event-specific details are provided on the individual event page.",
  },
  {
    q: "What time should I arrive?",
    a: "Arrival guidance depends on doors, venue policy and ticket tier. Event-specific details are provided on the individual event page.",
  },
  {
    q: "Do you offer VIP tables?",
    a: "VIP table availability depends on the event and venue. Use Book VIP or WhatsApp to request current options.",
  },
  {
    q: "How can I contact AWAARA?",
    a: "Use the contact form, email, or WhatsApp button. WhatsApp is the fastest option for event and VIP questions.",
  },
  {
    q: "Where are events located?",
    a: "AWAARA events are listed by city on the event page. Event-specific details are provided on the individual event page.",
  },
  {
    q: "Can event details change?",
    a: "Yes. Artists, venues, times, age rules and ticket details can change when required. Always check the individual event page before attending.",
  },
];
export const inquiryTypes = [
  "General Inquiries",
  "Event Bookings",
  "VIP Bookings",
  "Artist Bookings",
  "Partnerships",
];
