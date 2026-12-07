// Quote math for ClubThread Quotes: dates, validation and the itemized estimate.
//
// Owner: Jivitesh (task T3 in the plan).
// The tests in quote.test.js are the spec. Run them with `npm test`; they fail
// until every function below is built, and they pass when the contract is met.
//
// Every price here is a fictional demo price (money is in whole cents):
//   Blank shirt, per shirt:   Standard tee $4.00, Heavyweight tee $6.00, Long-sleeve tee $9.00
//   Print, per color, per side, per shirt:  $1.25
//   Screen setup, once per color per side:  $15.00
//   Rush (event 7 to 13 days away):         +15% of the subtotal, Math.round(subtotalCents * 15 / 100)
//   Standard timing (14+ days) adds $0. Too soon (under 7 days) adds no timing line.
//
// The input object that validate() and estimate() take:
//   {
//     club: "Robotics Club",     // string, trimmed
//     blank: "standard",         // "standard" | "heavyweight" | "longsleeve" | ""
//     quantity: 40,              // number; NaN when the field is empty
//     frontColors: 2,            // number; NaN when empty
//     backColors: 0,             // number; NaN when empty
//     eventDate: "2027-01-02",   // "YYYY-MM-DD" or ""
//   }
//
// `today` is always a Date passed in by the caller (pages pass new Date()),
// so the tests can fix the day.

/**
 * Whole calendar days from today's local date to `isoDate`. Past dates are negative.
 *
 * Read `isoDate` as a LOCAL date: new Date(year, month - 1, day). Never use
 * new Date("YYYY-MM-DD"), which is midnight UTC and lands on the evening before
 * in New Jersey. The time of day in `today` is ignored.
 *
 * @param {string} isoDate A date like "2027-01-02".
 * @param {Date} today The current moment, passed in by the caller.
 * @returns {number} Whole days, for example 14.
 */
export function daysUntil(isoDate, today) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(isoDate));
  if (!match) return NaN;
  const [, year, month, day] = match.map(Number);
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return NaN;
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  return Math.round((date.getTime() - start.getTime()) / 86_400_000);
}

/**
 * Which timing band a number of days falls in.
 *
 *   days >= 14       -> "standard"
 *   7 <= days <= 13  -> "rush"
 *   days < 7         -> "too-soon"
 *
 * @param {number} days Whole days until the event, from daysUntil().
 * @returns {"standard" | "rush" | "too-soon"}
 */
export function timingFor(days) {
  if (days >= 14) return "standard";
  if (days >= 7) return "rush";
  return "too-soon";
}

/**
 * Check the form input. Returns one { field, message } per problem, in field
 * order (club, blank, quantity, frontColors, backColors, eventDate), and an
 * empty array when everything is valid.
 *
 *   field        rule                                          message (exact)
 *   club         trimmed empty                                 Club Name: enter your club's name.
 *   club         longer than 60 characters                     Club Name: use 60 characters or fewer.
 *   blank        not standard, heavyweight or longsleeve       Shirt: pick a shirt.
 *   quantity     not an integer from 12 to 300                 Quantity: enter a whole number from 12 to 300.
 *   frontColors  not an integer from 1 to 4                    Front Ink Colors: pick 1 to 4.
 *   backColors   not an integer from 0 to 4                    Back Ink Colors: pick 0 to 4.
 *   eventDate    empty or not a real date                      Event Date: pick your event's date.
 *   eventDate    fewer than 7 days away (today and past too)   Event Date: pick a date at least 7 days from today.
 *
 * Each field gives at most one message.
 *
 * @param {object} input The input object described at the top of this file.
 * @param {Date} today The current moment.
 * @returns {{ field: string, message: string }[]}
 */
export function validate(input, today) {
  const errors = [];
  const club = String(input.club ?? "").trim();
  if (!club) errors.push({ field: "club", message: "Club Name: enter your club's name." });
  else if (club.length > 60) errors.push({ field: "club", message: "Club Name: use 60 characters or fewer." });

  if (!["standard", "heavyweight", "longsleeve"].includes(input.blank)) {
    errors.push({ field: "blank", message: "Shirt: pick a shirt." });
  }
  if (!Number.isInteger(input.quantity) || input.quantity < 12 || input.quantity > 300) {
    errors.push({ field: "quantity", message: "Quantity: enter a whole number from 12 to 300." });
  }
  if (!Number.isInteger(input.frontColors) || input.frontColors < 1 || input.frontColors > 4) {
    errors.push({ field: "frontColors", message: "Front Ink Colors: pick 1 to 4." });
  }
  if (!Number.isInteger(input.backColors) || input.backColors < 0 || input.backColors > 4) {
    errors.push({ field: "backColors", message: "Back Ink Colors: pick 0 to 4." });
  }
  const days = daysUntil(input.eventDate, today);
  if (!input.eventDate || !Number.isFinite(days)) {
    errors.push({ field: "eventDate", message: "Event Date: pick your event's date." });
  } else if (days < 7) {
    errors.push({ field: "eventDate", message: "Event Date: pick a date at least 7 days from today." });
  }
  return errors;
}

/**
 * Build the itemized demo estimate.
 *
 * Returns null when blank, quantity, frontColors or backColors is invalid.
 * The club and the date do not matter for that check. Otherwise returns:
 *
 *   {
 *     lines: [{ kind, label, cents }],  // in this order: blank, front, back, setup, timing
 *     subtotalCents,                    // blank + front + back + setup
 *     totalCents,                       // subtotal + the timing line
 *     perShirtCents,                    // Math.round(totalCents / quantity)
 *     timing,                           // null (no date) | "standard" | "rush" | "too-soon"
 *     daysAway,                         // null (no date) | integer from daysUntil()
 *   }
 *
 * The back line is only there when backColors > 0. The timing line is only
 * there for "standard" and "rush". "too-soon" adds no line, so total = subtotal.
 *
 *   kind    label (the x is U+00D7)            example: 40 Standard, front 2, back 1
 *   blank   Blank: 40 × Standard tee           16000
 *   front   Front print: 2 colors × 40         10000
 *   back    Back print: 1 color × 40            5000
 *   setup   Screen setup: 3 screens             4500
 *   timing  Standard timing  or  Rush printing: +15%       0
 *
 * Blank names in labels: Standard tee, Heavyweight tee, Long-sleeve tee.
 * Use the singular "color" and "screen" when the count is 1.
 * Setup screens = frontColors + backColors.
 *
 * @param {object} input The input object described at the top of this file.
 * @param {Date} today The current moment.
 * @returns {object | null}
 */
export function estimate(input, today) {
  const blankPrices = { standard: 400, heavyweight: 600, longsleeve: 900 };
  if (!Object.hasOwn(blankPrices, input.blank) || !Number.isInteger(input.quantity) || input.quantity < 12 || input.quantity > 300 ||
      !Number.isInteger(input.frontColors) || input.frontColors < 1 || input.frontColors > 4 ||
      !Number.isInteger(input.backColors) || input.backColors < 0 || input.backColors > 4) return null;

  const names = { standard: "Standard tee", heavyweight: "Heavyweight tee", longsleeve: "Long-sleeve tee" };
  const lines = [
    { kind: "blank", label: `Blank: ${input.quantity} × ${names[input.blank]}`, cents: blankPrices[input.blank] * input.quantity },
    { kind: "front", label: `Front print: ${input.frontColors} ${input.frontColors === 1 ? "color" : "colors"} × ${input.quantity}`, cents: 125 * input.frontColors * input.quantity },
  ];
  if (input.backColors > 0) {
    lines.push({ kind: "back", label: `Back print: ${input.backColors} ${input.backColors === 1 ? "color" : "colors"} × ${input.quantity}`, cents: 125 * input.backColors * input.quantity });
  }
  const screens = input.frontColors + input.backColors;
  lines.push({ kind: "setup", label: `Screen setup: ${screens} ${screens === 1 ? "screen" : "screens"}`, cents: 1500 * screens });

  const subtotalCents = lines.reduce((sum, line) => sum + line.cents, 0);
  const rawDaysAway = input.eventDate ? daysUntil(input.eventDate, today) : null;
  const daysAway = Number.isFinite(rawDaysAway) ? rawDaysAway : null;
  const timing = daysAway === null ? null : timingFor(daysAway);
  if (timing === "standard") lines.push({ kind: "timing", label: "Standard timing", cents: 0 });
  if (timing === "rush") lines.push({ kind: "timing", label: "Rush printing: +15%", cents: Math.round(subtotalCents * 15 / 100) });
  const totalCents = subtotalCents + (timing === "rush" ? Math.round(subtotalCents * 15 / 100) : 0);
  return { lines, subtotalCents, totalCents, perShirtCents: Math.round(totalCents / input.quantity), timing, daysAway };
}
