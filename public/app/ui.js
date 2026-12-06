// Shared rendering for ClubThread Quotes (used by Version A, Version B and the shop page).
// Every element is built with createElement and textContent, so text such as a club name
// is never parsed as HTML.
import { readRequests, clearRequests } from "./storage.js";

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

const BLANK_NAMES = {
  standard: "Standard tee",
  heavyweight: "Heavyweight tee",
  longsleeve: "Long-sleeve tee",
};

const BADGES = {
  standard: ["badge-standard", "Standard"],
  rush: ["badge-rush", "Rush"],
  "too-soon": ["badge-too-soon", "Too Soon"],
};

// The "why" line under each cost: every cost explains itself.
const WHY = {
  blank: "The shirt itself, priced per shirt.",
  front: "Ink for each front color, on every shirt.",
  back: "Ink for each back color, on every shirt.",
  setup: "Each screen is set up once, so this fee is the same for 12 shirts or 300.",
  standard: "Your event is 14 or more days away, so there is no rush charge.",
  rush: "Your event is 7 to 13 days away, so the shop has to rush the order.",
};

/**
 * Build one element: h("p", { class: "hint" }, "text", childNode).
 * String children become text nodes.
 * @param {string} tag
 * @param {Record<string, string>} [attrs]
 * @param {...(string | Node)} kids
 * @returns {HTMLElement}
 */
function h(tag, attrs = {}, ...kids) {
  const node = document.createElement(tag);
  for (const [name, value] of Object.entries(attrs)) {
    if (name === "class") node.className = value;
    else node.setAttribute(name, value);
  }
  node.append(...kids);
  return node;
}

/**
 * @param {number} cents Whole cents.
 * @returns {string} For example "$290.00".
 */
export function formatMoney(cents) {
  return money.format(cents / 100);
}

/**
 * @param {string} isoDate "YYYY-MM-DD", read as a local date.
 * @returns {string} For example "Jan 2, 2027".
 */
export function formatDay(isoDate) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(isoDate));
  if (!match) return String(isoDate ?? "");
  const [, y, m, d] = match.map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

/**
 * Read the six named fields into the input object the rules module takes.
 * @param {HTMLFormElement} form
 * @returns {{club: string, blank: string, quantity: number, frontColors: number, backColors: number, eventDate: string}}
 */
export function readForm(form) {
  const text = (name) => (form.elements[name] ? form.elements[name].value : "");
  const number = (name) => (text(name) === "" ? NaN : Number(text(name)));
  return {
    club: text("club").trim(),
    blank: text("blank"),
    quantity: number("quantity"),
    frontColors: number("frontColors"),
    backColors: number("backColors"),
    eventDate: text("eventDate"),
  };
}

/**
 * Remove every error mark from the form.
 * @param {HTMLFormElement} form
 */
export function clearErrors(form) {
  for (const field of form.querySelectorAll("[aria-invalid]")) field.removeAttribute("aria-invalid");
  for (const message of form.querySelectorAll(".field-error")) message.textContent = "";
  const summary = form.querySelector("[data-error-summary]");
  if (summary) summary.replaceChildren();
}

/**
 * Mark each invalid field, write its message, list all messages in the summary,
 * and focus the first invalid field. An empty list just clears.
 * @param {HTMLFormElement} form
 * @param {{field: string, message: string}[]} errors
 */
export function showErrors(form, errors) {
  clearErrors(form);
  const summary = form.querySelector("[data-error-summary]");
  let first = null;
  for (const { field, message } of errors) {
    const input = form.elements[field];
    const slot = form.querySelector(`#${field}-error`);
    const line = h("p", {}, message);
    if (input) {
      input.setAttribute("aria-invalid", "true");
      first ??= input;
      // Editing the field clears its own error, so a fixed value never sits under a stale message.
      input.addEventListener(
        "input",
        () => {
          input.removeAttribute("aria-invalid");
          if (slot) slot.textContent = "";
          line.remove();
        },
        { once: true },
      );
    }
    if (slot) slot.textContent = message;
    if (summary) summary.append(line);
  }
  if (first) first.focus();
}

/**
 * @param {string} timing "standard" | "rush" | "too-soon"
 * @returns {HTMLElement}
 */
function badge(timing) {
  const [className, text] = BADGES[timing] ?? BADGES["too-soon"];
  return h("span", { class: `badge ${className}` }, text);
}

/**
 * Fill `el` with the timing badge and sentence. null empties it.
 * @param {HTMLElement} el
 * @param {"standard" | "rush" | "too-soon" | null} timing
 * @param {number | null} daysAway
 */
export function renderTiming(el, timing, daysAway) {
  el.replaceChildren();
  if (!timing) return;
  const sentence = {
    standard: `Standard timing fits: ${daysAway} days away.`,
    rush: `Rush: ${daysAway} days away. Rush adds 15% to the order.`,
    "too-soon": "Pick a date at least 7 days from today.",
  }[timing];
  el.append(badge(timing), " ", sentence);
}

/**
 * The itemized lines table, shared by the estimate and the receipt.
 * @param {{kind: string, label: string, cents: number}[]} lines
 * @param {number} totalCents
 * @param {number} perShirtCents
 * @returns {HTMLTableElement}
 */
function linesTable(lines, totalCents, perShirtCents) {
  const why = (line) =>
    line.kind === "timing" ? (line.label.startsWith("Rush") ? WHY.rush : WHY.standard) : WHY[line.kind];
  const rows = lines.map((line) =>
    h(
      "tr",
      {},
      h(
        "th",
        { scope: "row" },
        h("span", { class: "line-label" }, line.label),
        h("span", { class: "line-why" }, why(line) ?? ""),
      ),
      h("td", { class: "amount" }, formatMoney(line.cents)),
    ),
  );
  const total = (className, label, cents) =>
    h("tr", { class: className }, h("th", { scope: "row" }, label), h("td", { class: "amount" }, formatMoney(cents)));
  return h(
    "table",
    { class: "lines" },
    h("caption", { class: "visually-hidden" }, "Itemized demo estimate"),
    h("tbody", {}, ...rows),
    h("tfoot", {}, total("line-total", "Total", totalCents), total("line-per", "Per shirt", perShirtCents)),
  );
}

/**
 * Fill `el` with the itemized estimate. null shows the placeholder.
 * @param {HTMLElement} el
 * @param {{lines: object[], totalCents: number, perShirtCents: number} | null} est
 */
export function renderEstimate(el, est) {
  if (!est) {
    el.replaceChildren(h("p", { class: "placeholder" }, "Add the shirt details to see your estimate."));
    return;
  }
  el.replaceChildren(
    h("p", { class: "demo-label" }, "Demo Estimate"),
    linesTable(est.lines, est.totalCents, est.perShirtCents),
    h("p", { class: "no-hidden-fees" }, "No hidden fees: every cost is a line above."),
  );
}

const plural = (count, word) => `${count} ${word}${count === 1 ? "" : "s"}`;

/**
 * Fill `el` with the receipt for a saved record. The heading has tabindex -1 so a page can focus it.
 * @param {HTMLElement} el
 * @param {object} record A record returned by saveRequest().
 */
export function renderReceipt(el, record) {
  const shirts = [
    `${record.quantity} ${BLANK_NAMES[record.blank] ?? record.blank}`,
    plural(record.frontColors, "front color"),
    record.backColors > 0 ? plural(record.backColors, "back color") : "no back print",
  ].join(", ");
  const saved = new Date(record.savedAt).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" });
  const printButton = h("button", { type: "button", class: "button button-primary no-print", "data-print": "" }, "Print for Your Funding Request");
  printButton.addEventListener("click", () => window.print());
  el.replaceChildren(
    h("h2", { tabindex: "-1" }, "Request Saved"),
    h("p", { class: "reference" }, "Reference ", h("strong", {}, record.reference)),
    h(
      "dl",
      { class: "facts" },
      h("dt", {}, "Club"),
      h("dd", {}, record.club),
      h("dt", {}, "Shirts"),
      h("dd", {}, shirts),
      h("dt", {}, "Event Date"),
      h("dd", {}, formatDay(record.eventDate), " ", badge(record.timing)),
      h("dt", {}, "Saved"),
      h("dd", {}, saved),
      h("dt", {}, "Status"),
      h("dd", {}, record.status),
    ),
    linesTable(record.lines, record.totalCents, record.perShirtCents),
    h("p", { class: "demo-note" }, "Demo estimate, not an invoice. Prices are made up for a class project."),
    h("p", { class: "next-step" }, "Print this for your funding request, and keep the reference to find it again."),
    printButton,
  );
}

/**
 * @param {object} record
 * @returns {HTMLLIElement}
 */
function requestItem(record) {
  return h(
    "li",
    { class: "request" },
    h("span", { class: "request-ref" }, record.reference),
    h("span", { class: "request-club" }, record.club),
    h("span", { class: "request-detail" }, `${record.quantity} shirts · Event ${formatDay(record.eventDate)}`),
    badge(record.timing),
    h("span", { class: "amount" }, formatMoney(record.totalCents)),
    h("span", { class: "request-status" }, record.status),
    h("span", { class: "request-version" }, `Version ${record.version}`),
  );
}

/**
 * Render My Requests into `el`: a Find by Reference box and the saved list, newest first.
 * Reads storage itself. Safe to call again after a save: it rebuilds everything, so
 * listeners are never doubled.
 * @param {HTMLElement} el
 */
export function mountMyRequests(el) {
  let records;
  try {
    records = readRequests();
  } catch {
    const clear = h("button", { type: "button", class: "button" }, "Clear Demo Data");
    clear.addEventListener("click", () => {
      if (!confirm("Delete the demo requests saved in this browser?")) return;
      try {
        clearRequests();
      } catch {
        // Storage is blocked; mounting again shows the same message.
      }
      mountMyRequests(el);
    });
    el.replaceChildren(
      h("p", { role: "alert" }, "Saved requests in this browser can't be read."),
      h("p", {}, clear),
    );
    return;
  }

  const find = h("input", {
    id: "find-reference",
    type: "search",
    autocomplete: "off",
    spellcheck: "false",
  });
  const list = h("ul", { class: "requests" });
  const empty = h("p", { class: "empty" });

  function draw() {
    const query = find.value.trim().toLowerCase();
    const shown = records.filter((record) => String(record.reference).toLowerCase().includes(query));
    list.replaceChildren(...shown.map(requestItem));
    list.hidden = shown.length === 0;
    empty.hidden = shown.length > 0;
    empty.textContent = records.length
      ? "No request with that reference."
      : "No saved requests in this browser yet.";
  }

  find.addEventListener("input", draw);
  el.replaceChildren(
    h("div", { class: "field find" }, h("label", { for: "find-reference" }, "Find by Reference"), find),
    list,
    empty,
  );
  draw();
}
