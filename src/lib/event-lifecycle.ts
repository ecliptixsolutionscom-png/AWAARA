export type EventLifecycle = "upcoming" | "live" | "completed" | "cancelled";

type TimedEvent = {
  date: string;
  startDate?: string;
  endDate?: string;
  lifecycle?: EventLifecycle;
  ticketAvailability?: "on-sale" | "sold-out" | "unavailable";
  status: string;
  featured: boolean;
};

export function eventLifecycle(event: TimedEvent, now: number | null = Date.now()): EventLifecycle {
  if (event.lifecycle === "cancelled" || event.lifecycle === "completed") return event.lifecycle;
  // The server and first client render share the configured state; the clock starts after hydration.
  if (now === null) return event.lifecycle ?? "upcoming";
  if (event.endDate && now >= Date.parse(event.endDate)) return "completed";
  if (event.startDate && now >= Date.parse(event.startDate)) return "live";
  if (!event.startDate && now >= Date.parse(`${event.date}T23:59:59-07:00`)) return "completed";
  return "upcoming";
}

export function canBookEvent(event: TimedEvent, now: number | null = Date.now()) {
  const state = eventLifecycle(event, now);
  return (
    (state === "upcoming" || state === "live") &&
    (event.ticketAvailability
      ? event.ticketAvailability === "on-sale"
      : event.status !== "Sold Out")
  );
}

export function eventStatusLabel(event: TimedEvent, now: number | null = Date.now()) {
  const state = eventLifecycle(event, now);
  if (state === "completed") return "Completed";
  if (state === "cancelled") return "Cancelled";
  if (state === "live") return "Live";
  if (event.ticketAvailability === "unavailable") return "Tickets coming soon";
  if (event.ticketAvailability === "sold-out") return "Sold Out";
  return event.status;
}

export function sortEvents<T extends TimedEvent>(
  events: T[],
  now: number | null = Date.now(),
): T[] {
  const rank = { live: 0, upcoming: 1, completed: 2, cancelled: 3 };
  return [...events].sort((a, b) => {
    const stateA = eventLifecycle(a, now),
      stateB = eventLifecycle(b, now);
    return (
      rank[stateA] - rank[stateB] ||
      (Date.parse(a.startDate ?? a.date) - Date.parse(b.startDate ?? b.date)) *
        (stateA === "completed" ? -1 : 1)
    );
  });
}

export function selectFeaturedEvent<T extends TimedEvent>(
  events: T[],
  now: number | null = Date.now(),
) {
  return sortEvents(events, now).find((event) => event.featured && canBookEvent(event, now));
}

export function countdownUnits(startDate: string, now: number) {
  const ms = Math.max(0, Date.parse(startDate) - now);
  return [
    { label: "Days", value: Math.floor(ms / 86400000) },
    { label: "Hours", value: Math.floor(ms / 3600000) % 24 },
    { label: "Minutes", value: Math.floor(ms / 60000) % 60 },
    { label: "Seconds", value: Math.floor(ms / 1000) % 60 },
  ];
}
