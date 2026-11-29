import { activeEvents, brand, contactConfig, type EventItem } from "@/data/site";
import { eventLifecycle, canBookEvent } from "@/lib/event-lifecycle";

export const siteUrl = "https://awaara.live";
export const ogImageUrl = `${siteUrl}/awaara-social-preview-v2.png`;

export function absoluteUrl(path = "/") {
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

export function pageMeta({
  title,
  description,
  path = "/",
  image = ogImageUrl,
  type = "website",
  eventImage = false,
  canonicalUrl,
}: {
  title: string;
  description: string;
  path?: string;
  image?: string;
  type?: string;
  eventImage?: boolean;
  canonicalUrl?: string;
}) {
  const url = canonicalUrl ?? absoluteUrl(path);
  return [
    { title },
    { name: "description", content: description },
    { name: "robots", content: "index, follow" },
    { property: "og:type", content: type },
    { property: "og:site_name", content: brand.name },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:image", content: image },
    { property: "og:image:secure_url", content: image },
    {
      property: "og:image:type",
      content: /\.webp(?:[?#]|$)/i.test(image)
        ? "image/webp"
        : /\.jpe?g(?:[?#]|$)/i.test(image)
          ? "image/jpeg"
          : "image/png",
    },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: eventImage ? "1600" : "630" },
    {
      property: "og:image:alt",
      content: eventImage ? title : "Official AWAARA gold eagle logo on a dark branded background",
    },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
  ];
}

export function canonical(path = "/") {
  return { rel: "canonical", href: absoluteUrl(path) };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: brand.name,
    url: siteUrl,
    description:
      "AWAARA creates unforgettable Desi entertainment experiences across Canada — from live concerts and DJ nights to cultural celebrations and premium private events.",
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: brand.name,
    url: siteUrl,
    logo: absoluteUrl("/brand/awaara-logo-gold.png"),
    email: brand.email,
    telephone: contactConfig.phoneInternational,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: contactConfig.phoneInternational,
      contactType: "customer service",
      url: contactConfig.whatsappUrl,
    },
    sameAs: [brand.instagram, brand.facebook, brand.youtube, brand.tiktok].filter(Boolean),
  };
}

export function eventsJsonLd() {
  return activeEvents.map(eventJsonLd);
}

export function eventJsonLd(event: EventItem) {
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title,
    description: event.description,
    startDate: event.startDate ?? event.date,
    ...(event.endDate ? { endDate: event.endDate } : {}),
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus:
      eventLifecycle(event) === "cancelled"
        ? "https://schema.org/EventCancelled"
        : "https://schema.org/EventScheduled",
    image: [`https://awaara.live${event.image}`],
    url: `https://awaara.live/events/${event.slug}`,
    location: {
      "@type": "Place",
      name: event.venue,
      address: {
        "@type": "PostalAddress",
        streetAddress: event.address,
        addressLocality: event.city,
        addressRegion: event.province,
        addressCountry: "CA",
      },
    },
    organizer: {
      "@type": "Organization",
      name: brand.name,
      url: "https://awaara.live",
    },
    performer: event.artists.map((name) => ({ "@type": "Person", name })),
    ...(canBookEvent(event) && event.ticketUrl
      ? {
          offers: {
            "@type": "Offer",
            url: event.ticketUrl,
            availability: "https://schema.org/InStock",
          },
        }
      : {}),
  };
}
