import assert from "node:assert/strict";
import {
  eventLifecycle,
  canBookEvent,
  sortEvents,
  selectFeaturedEvent,
  countdownUnits,
} from "../src/lib/event-lifecycle.ts";

const christmas = {
  date: "2026-12-25",
  startDate: "2026-12-25T21:30:00-07:00",
  endDate: "2026-12-26T02:00:00-07:00",
  lifecycle: "upcoming",
  ticketAvailability: "on-sale",
  status: "On Sale",
  featured: true,
};
const before = Date.parse("2026-12-25T21:29:59-07:00");
const start = Date.parse(christmas.startDate),
  end = Date.parse(christmas.endDate);
assert.equal(eventLifecycle(christmas, before), "upcoming");
assert.equal(eventLifecycle(christmas, start), "live");
assert.equal(eventLifecycle(christmas, end - 1), "live");
assert.equal(eventLifecycle(christmas, end), "completed");
assert.equal(canBookEvent(christmas, before), true);
assert.equal(canBookEvent(christmas, end), false);
assert.equal(canBookEvent({ ...christmas, ticketAvailability: "unavailable" }, before), false);
assert.equal(canBookEvent({ ...christmas, ticketAvailability: "sold-out" }, before), false);
assert.equal(eventLifecycle({ ...christmas, lifecycle: "cancelled" }, before), "cancelled");
assert.equal(canBookEvent({ ...christmas, lifecycle: "cancelled" }, before), false);
assert.equal(selectFeaturedEvent([christmas], end), undefined);
assert.equal(selectFeaturedEvent([{ ...christmas, lifecycle: "cancelled" }], before), undefined);
assert.deepEqual(
  countdownUnits(christmas.startDate, before).map((x) => x.value),
  [0, 0, 0, 1],
);
assert.deepEqual(
  countdownUnits(christmas.startDate, end).map((x) => x.value),
  [0, 0, 0, 0],
);
assert.equal(start, Date.parse("2026-12-26T04:30:00Z"));
const completed = { ...christmas, lifecycle: "completed", featured: false };
const next = {
  ...christmas,
  startDate: "2027-01-01T21:30:00-07:00",
  endDate: "2027-01-02T02:00:00-07:00",
};
assert.deepEqual(sortEvents([completed, next, christmas], start), [christmas, next, completed]);
console.log(
  "Event lifecycle checks passed: boundaries, timezone, booking, cancellation, featured eligibility, sorting and countdown.",
);
