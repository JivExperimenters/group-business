// These tests are the spec for quote.js (task T3). They fail until quote.js is built.
// All money is in whole cents.
import { test } from "node:test";
import assert from "node:assert/strict";
import { daysUntil, timingFor, validate, estimate } from "./quote.js";

// A fixed "today": Saturday, Dec 5, 2026, 9:00 AM local time.
const today = new Date(2026, 11, 5, 9, 0);

// The "YYYY-MM-DD" date that is `days` days after `today`, built from local date parts.
function dateAfter(days) {
  const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + days);
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
}

// Scenario S1: 40 Standard tees, 2 front colors, no back print, event 30 days out.
function s1(overrides = {}) {
  return {
    club: "Robotics Club",
    blank: "standard",
    quantity: 40,
    frontColors: 2,
    backColors: 0,
    eventDate: dateAfter(30),
    ...overrides,
  };
}

function line(est, kind) {
  return est.lines.find((l) => l.kind === kind);
}

function messageFor(input, field) {
  return validate(input, today)
    .filter((e) => e.field === field)
    .map((e) => e.message);
}

// ---------- daysUntil ----------

test("daysUntil counts whole calendar days to a local date", () => {
  assert.equal(daysUntil(dateAfter(30), today), 30);
  assert.equal(daysUntil(dateAfter(0), today), 0);
});

test("daysUntil ignores the time of day in today", () => {
  const lateEvening = new Date(2026, 11, 5, 23, 30);
  assert.equal(daysUntil("2026-12-19", lateEvening), 14);
});

test("daysUntil gives negative numbers for past dates", () => {
  assert.equal(daysUntil("2026-12-04", today), -1);
  assert.equal(daysUntil("2026-11-25", today), -10);
});

test("daysUntil stays a whole number across a daylight saving change", () => {
  // Dec 5, 2026 to Mar 15, 2027: 26 + 31 + 28 + 15 days.
  assert.equal(daysUntil("2027-03-15", today), 100);
});

// ---------- timingFor ----------

test("timingFor says standard from 14 days on", () => {
  assert.equal(timingFor(14), "standard");
  assert.equal(timingFor(100), "standard");
});

test("timingFor says rush from 7 to 13 days", () => {
  assert.equal(timingFor(13), "rush");
  assert.equal(timingFor(7), "rush");
});

test("timingFor says too-soon under 7 days, including today and the past", () => {
  assert.equal(timingFor(6), "too-soon");
  assert.equal(timingFor(0), "too-soon");
  assert.equal(timingFor(-3), "too-soon");
});

// ---------- estimate ----------

test("estimate for 40 Standard tees, front 2, back 0, 30 days out lists four lines", () => {
  const est = estimate(s1(), today);
  assert.deepEqual(est.lines, [
    { kind: "blank", label: "Blank: 40 × Standard tee", cents: 16000 },
    { kind: "front", label: "Front print: 2 colors × 40", cents: 10000 },
    { kind: "setup", label: "Screen setup: 2 screens", cents: 3000 },
    { kind: "timing", label: "Standard timing", cents: 0 },
  ]);
  assert.equal(est.subtotalCents, 29000);
  assert.equal(est.totalCents, 29000);
  assert.equal(est.perShirtCents, 725);
  assert.equal(est.timing, "standard");
  assert.equal(est.daysAway, 30);
});

test("estimate adds exactly $65.00 for one back color", () => {
  const base = estimate(s1(), today);
  const est = estimate(s1({ backColors: 1 }), today);
  assert.deepEqual(est.lines.map((l) => l.kind), ["blank", "front", "back", "setup", "timing"]);
  assert.deepEqual(line(est, "back"), {
    kind: "back",
    label: "Back print: 1 color × 40",
    cents: 5000,
  });
  assert.deepEqual(line(est, "setup"), {
    kind: "setup",
    label: "Screen setup: 3 screens",
    cents: 4500,
  });
  assert.equal(est.totalCents, 35500);
  assert.equal(est.perShirtCents, 888);
  assert.equal(est.totalCents - base.totalCents, 6500);
});

test("estimate adds a 15% rush line when the event is 10 days away", () => {
  const est = estimate(s1({ eventDate: dateAfter(10) }), today);
  assert.deepEqual(line(est, "timing"), { kind: "timing", label: "Rush printing: +15%", cents: 4350 });
  assert.equal(est.subtotalCents, 29000);
  assert.equal(est.totalCents, 33350);
  assert.equal(est.perShirtCents, 834);
  assert.equal(est.timing, "rush");
  assert.equal(est.daysAway, 10);
});

test("estimate treats 14 days as standard and 13 days as rush", () => {
  assert.equal(estimate(s1({ eventDate: dateAfter(14) }), today).timing, "standard");
  assert.equal(estimate(s1({ eventDate: dateAfter(13) }), today).timing, "rush");
});

test("estimate treats 7 days as rush", () => {
  const est = estimate(s1({ eventDate: dateAfter(7) }), today);
  assert.equal(est.timing, "rush");
  assert.equal(line(est, "timing").cents, 4350);
});

test("estimate for 6 days out is too-soon, with no timing line and total equal to subtotal", () => {
  const est = estimate(s1({ eventDate: dateAfter(6) }), today);
  assert.equal(est.timing, "too-soon");
  assert.equal(est.daysAway, 6);
  assert.equal(line(est, "timing"), undefined);
  assert.equal(est.lines.length, 3);
  assert.equal(est.totalCents, est.subtotalCents);
  assert.equal(est.totalCents, 29000);
});

test("estimate with no event date has no timing, no days away and no timing line", () => {
  const est = estimate(s1({ eventDate: "" }), today);
  assert.equal(est.timing, null);
  assert.equal(est.daysAway, null);
  assert.equal(line(est, "timing"), undefined);
  assert.equal(est.totalCents, 29000);
});

test("estimate for 12 shirts, front 2, costs $108.00 and $9.00 each", () => {
  const est = estimate(s1({ quantity: 12 }), today);
  assert.equal(est.totalCents, 10800);
  assert.equal(est.perShirtCents, 900);
});

test("estimate for 100 shirts, front 2, costs $680.00 and $6.80 each", () => {
  const est = estimate(s1({ quantity: 100 }), today);
  assert.equal(est.totalCents, 68000);
  assert.equal(est.perShirtCents, 680);
});

test("estimate prices and labels the Heavyweight tee blank", () => {
  const est = estimate(s1({ blank: "heavyweight" }), today);
  assert.deepEqual(line(est, "blank"), {
    kind: "blank",
    label: "Blank: 40 × Heavyweight tee",
    cents: 24000,
  });
});

test("estimate prices and labels the Long-sleeve tee blank", () => {
  const est = estimate(s1({ blank: "longsleeve" }), today);
  assert.deepEqual(line(est, "blank"), {
    kind: "blank",
    label: "Blank: 40 × Long-sleeve tee",
    cents: 36000,
  });
});

test("estimate says '1 color' and '1 screen' in the singular", () => {
  const est = estimate(s1({ frontColors: 1 }), today);
  assert.equal(line(est, "front").label, "Front print: 1 color × 40");
  assert.equal(line(est, "front").cents, 5000);
  assert.equal(line(est, "setup").label, "Screen setup: 1 screen");
  assert.equal(line(est, "setup").cents, 1500);
});

test("estimate returns null for an invalid quantity", () => {
  assert.equal(estimate(s1({ quantity: 11 }), today), null);
  assert.equal(estimate(s1({ quantity: 301 }), today), null);
  assert.equal(estimate(s1({ quantity: NaN }), today), null);
});

test("estimate returns null when the shirt is not picked", () => {
  assert.equal(estimate(s1({ blank: "" }), today), null);
});

test("estimate returns null for invalid color counts", () => {
  assert.equal(estimate(s1({ frontColors: 0 }), today), null);
  assert.equal(estimate(s1({ frontColors: NaN }), today), null);
  assert.equal(estimate(s1({ backColors: 5 }), today), null);
  assert.equal(estimate(s1({ backColors: NaN }), today), null);
});

test("estimate still works with an empty club name", () => {
  const est = estimate(s1({ club: "" }), today);
  assert.equal(est.totalCents, 29000);
});

// ---------- validate ----------

test("validate returns no problems for a valid input", () => {
  assert.deepEqual(validate(s1(), today), []);
});

test("validate asks for a club name when it is empty or only spaces", () => {
  const expected = ["Club Name: enter your club's name."];
  assert.deepEqual(messageFor(s1({ club: "" }), "club"), expected);
  assert.deepEqual(messageFor(s1({ club: "   " }), "club"), expected);
});

test("validate rejects a 61-character club name and accepts 60", () => {
  assert.deepEqual(messageFor(s1({ club: "a".repeat(61) }), "club"), [
    "Club Name: use 60 characters or fewer.",
  ]);
  assert.deepEqual(messageFor(s1({ club: "a".repeat(60) }), "club"), []);
});

test("validate asks for a shirt when none is picked or the id is unknown", () => {
  const expected = ["Shirt: pick a shirt."];
  assert.deepEqual(messageFor(s1({ blank: "" }), "blank"), expected);
  assert.deepEqual(messageFor(s1({ blank: "hoodie" }), "blank"), expected);
});

test("validate rejects quantities outside 12 to 300, fractions and NaN", () => {
  const expected = ["Quantity: enter a whole number from 12 to 300."];
  for (const quantity of [5, 11, 12.5, 301, 400, NaN]) {
    assert.deepEqual(messageFor(s1({ quantity }), "quantity"), expected, `quantity ${quantity}`);
  }
});

test("validate accepts the quantity limits 12 and 300", () => {
  assert.deepEqual(messageFor(s1({ quantity: 12 }), "quantity"), []);
  assert.deepEqual(messageFor(s1({ quantity: 300 }), "quantity"), []);
});

test("validate rejects front colors outside 1 to 4", () => {
  const expected = ["Front Ink Colors: pick 1 to 4."];
  assert.deepEqual(messageFor(s1({ frontColors: 0 }), "frontColors"), expected);
  assert.deepEqual(messageFor(s1({ frontColors: 5 }), "frontColors"), expected);
});

test("validate rejects back colors outside 0 to 4", () => {
  const expected = ["Back Ink Colors: pick 0 to 4."];
  assert.deepEqual(messageFor(s1({ backColors: -1 }), "backColors"), expected);
  assert.deepEqual(messageFor(s1({ backColors: 5 }), "backColors"), expected);
});

test("validate accepts no back print and four colors on each side", () => {
  assert.deepEqual(messageFor(s1({ backColors: 0 }), "backColors"), []);
  assert.deepEqual(messageFor(s1({ backColors: 4 }), "backColors"), []);
  assert.deepEqual(messageFor(s1({ frontColors: 4 }), "frontColors"), []);
});

test("validate asks for an event date when it is empty or not a real date", () => {
  const expected = ["Event Date: pick your event's date."];
  assert.deepEqual(messageFor(s1({ eventDate: "" }), "eventDate"), expected);
  assert.deepEqual(messageFor(s1({ eventDate: "not-a-date" }), "eventDate"), expected);
  assert.deepEqual(messageFor(s1({ eventDate: "2027-02-30" }), "eventDate"), expected);
});

test("validate rejects a date 6 days out, today, and a past date", () => {
  const expected = ["Event Date: pick a date at least 7 days from today."];
  assert.deepEqual(messageFor(s1({ eventDate: dateAfter(6) }), "eventDate"), expected);
  assert.deepEqual(messageFor(s1({ eventDate: dateAfter(0) }), "eventDate"), expected);
  assert.deepEqual(messageFor(s1({ eventDate: dateAfter(-3) }), "eventDate"), expected);
});

test("validate accepts a date exactly 7 days out", () => {
  assert.deepEqual(messageFor(s1({ eventDate: dateAfter(7) }), "eventDate"), []);
});

test("validate returns several problems in field order", () => {
  const errors = validate(
    {
      club: "",
      blank: "",
      quantity: 5,
      frontColors: 0,
      backColors: 9,
      eventDate: "",
    },
    today,
  );
  assert.deepEqual(errors, [
    { field: "club", message: "Club Name: enter your club's name." },
    { field: "blank", message: "Shirt: pick a shirt." },
    { field: "quantity", message: "Quantity: enter a whole number from 12 to 300." },
    { field: "frontColors", message: "Front Ink Colors: pick 1 to 4." },
    { field: "backColors", message: "Back Ink Colors: pick 0 to 4." },
    { field: "eventDate", message: "Event Date: pick your event's date." },
  ]);
});
