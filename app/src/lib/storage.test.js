import { test } from "node:test";
import assert from "node:assert/strict";
import {
  DESIGNS_KEY,
  STORAGE_KEY,
  clearRequests,
  deleteDesign,
  deleteRequest,
  readDesign,
  readRequests,
  saveDesign,
  saveRequest,
  updateRequest,
} from "./storage.js";
import { DESIGN_MAX_CHARS } from "./design.js";
import { estimate, validate } from "./quote.js";

const CANT_READ = "Saved requests in this browser can't be read.";
const request = (fields) => ({ timing: "standard", totalCents: 29000, ...fields });

// A tiny in-memory stand-in for localStorage.
function fakeStorage() {
  const data = new Map();
  return {
    getItem: (key) => (data.has(key) ? data.get(key) : null),
    setItem: (key, value) => data.set(key, String(value)),
    removeItem: (key) => data.delete(key),
  };
}

const fields = { version: "B", club: "Robotics Club", totalCents: 29000 };

test("empty storage reads as an empty list", () => {
  assert.deepEqual(readRequests(fakeStorage()), []);
});

test("saving returns a CTQ reference, an ISO date, Pending status and the given fields", () => {
  const record = saveRequest(fields, fakeStorage());
  assert.match(record.reference, /^CTQ-[0-9A-F]{8}$/);
  assert.equal(new Date(record.savedAt).toISOString(), record.savedAt);
  assert.equal(record.status, "Pending");
  assert.equal(record.version, "B");
  assert.equal(record.club, "Robotics Club");
  assert.equal(record.totalCents, 29000);
});

test("a saved request is found again by a fresh read (the reload case)", () => {
  const storage = fakeStorage();
  const saved = saveRequest(request(fields), storage);
  const found = readRequests(storage);
  assert.equal(found.length, 1);
  assert.deepEqual(found[0], saved);
});

test("the newest request comes first", () => {
  const storage = fakeStorage();
  const first = saveRequest(request({ club: "First" }), storage);
  const second = saveRequest(request({ club: "Second" }), storage);
  const found = readRequests(storage);
  assert.deepEqual(
    found.map((r) => r.reference),
    [second.reference, first.reference],
  );
});

test("keeps only the 30 newest requests", () => {
  const storage = fakeStorage();
  for (let i = 1; i <= 31; i++) saveRequest(request({ club: "Club " + i }), storage);
  const found = readRequests(storage);
  assert.equal(found.length, 30);
  assert.equal(found[0].club, "Club 31");
  assert.equal(found[29].club, "Club 2");
});

test("invalid JSON throws the can't-be-read message", () => {
  const storage = fakeStorage();
  storage.setItem(STORAGE_KEY, "{not json");
  assert.throws(() => readRequests(storage), { message: CANT_READ });
});

test("saved JSON that is not an array throws the can't-be-read message", () => {
  const storage = fakeStorage();
  storage.setItem(STORAGE_KEY, JSON.stringify({ club: "Not a list" }));
  assert.throws(() => readRequests(storage), { message: CANT_READ });
});

test("an array containing null throws the can't-be-read message", () => {
  const storage = fakeStorage();
  storage.setItem(STORAGE_KEY, JSON.stringify([null]));
  assert.throws(() => readRequests(storage), { message: CANT_READ });
});

test("an entry without a reference throws the can't-be-read message", () => {
  const storage = fakeStorage();
  storage.setItem(STORAGE_KEY, JSON.stringify([{ timing: "standard", totalCents: 29000 }]));
  assert.throws(() => readRequests(storage), { message: CANT_READ });
});

test("an entry with wrong-case timing throws the can't-be-read message", () => {
  const storage = fakeStorage();
  storage.setItem(STORAGE_KEY, JSON.stringify([{ reference: "CTQ-12345678", timing: "Standard", totalCents: 29000 }]));
  assert.throws(() => readRequests(storage), { message: CANT_READ });
});

test("blocked storage throws the can't-be-read message instead of its own text", () => {
  const storage = fakeStorage();
  storage.getItem = () => {
    throw new Error("Storage access blocked");
  };
  assert.throws(() => readRequests(storage), { message: CANT_READ });
});

test("clearing removes our key and leaves other keys alone", () => {
  const storage = fakeStorage();
  storage.setItem("something-else", "keep me");
  saveRequest(fields, storage);
  clearRequests(storage);
  assert.deepEqual(readRequests(storage), []);
  assert.equal(storage.getItem(STORAGE_KEY), null);
  assert.equal(storage.getItem("something-else"), "keep me");
});

test("deleting a request removes only that one and keeps the order", () => {
  const storage = fakeStorage();
  const first = saveRequest(request({ club: "First" }), storage);
  const middle = saveRequest(request({ club: "Middle" }), storage);
  const last = saveRequest(request({ club: "Last" }), storage);
  deleteRequest(middle.reference, storage);
  assert.deepEqual(readRequests(storage), [last, first]);
});

test("deleting a reference that is not saved changes nothing", () => {
  const storage = fakeStorage();
  const kept = saveRequest(request({ club: "Kept" }), storage);
  deleteRequest("CTQ-00000000", storage);
  assert.deepEqual(readRequests(storage), [kept]);
});

test("a full storage makes saving throw and keeps the old list", () => {
  const storage = fakeStorage();
  const kept = saveRequest(request({ club: "Kept" }), storage);
  storage.setItem = () => {
    throw new Error("QuotaExceededError");
  };
  assert.throws(() => saveRequest({ club: "Lost" }, storage), {
    message: "QuotaExceededError",
  });
  assert.deepEqual(readRequests(storage), [kept]);
});

// ---------- #46 L4: saved designs and request updates ----------

const editorToday = new Date(2026, 11, 1);

function editorDateAfter(days) {
  const date = new Date(editorToday.getFullYear(), editorToday.getMonth(), editorToday.getDate() + days);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function s1SavedRequest(overrides = {}) {
  const input = {
    club: "Robotics Club",
    blank: "standard",
    quantity: 40,
    frontColors: 2,
    backColors: 0,
    eventDate: editorDateAfter(21),
    ...overrides,
  };
  const result = estimate(input, editorToday);
  return {
    reference: "CTQ-1234ABCD",
    savedAt: "2026-12-01T12:00:00.000Z",
    version: "B",
    ...input,
    timing: "standard",
    lines: result.lines,
    totalCents: 29000,
    perShirtCents: result.perShirtCents,
    status: "Pending",
  };
}

function design(reference = "CTQ-1234ABCD", overrides = {}) {
  return {
    reference,
    shirtColor: "white",
    sides: { front: [], back: [] },
    ...overrides,
  };
}

test("a saved design reads back equal", { todo: "#46 L4" }, () => {
  const storage = fakeStorage();
  const saved = design();
  saveDesign(saved, storage);
  assert.deepEqual(readDesign(saved.reference, storage), saved);
});

test("an unknown design reference reads as null", { todo: "#46 L4" }, () => {
  assert.equal(readDesign("CTQ-00000000", fakeStorage()), null);
});

test("a design over DESIGN_MAX_CHARS is refused and nothing is stored", { todo: "#46 L4" }, () => {
  const storage = fakeStorage();
  const tooLarge = design("CTQ-LARGE000", { shirtColor: "x".repeat(DESIGN_MAX_CHARS) });
  assert.throws(() => saveDesign(tooLarge, storage), {
    message: "This design is too large to save. Try a smaller logo.",
  });
  assert.equal(storage.getItem(DESIGNS_KEY), null);
});

test("deleteDesign removes only that design", { todo: "#46 L4" }, () => {
  const storage = fakeStorage();
  const removed = design("CTQ-REMOVED1");
  const kept = design("CTQ-KEPT0001");
  saveDesign(removed, storage);
  saveDesign(kept, storage);
  deleteDesign(removed.reference, storage);
  assert.equal(readDesign(removed.reference, storage), null);
  assert.deepEqual(readDesign(kept.reference, storage), kept);
});

test("unreadable designs JSON throws the design read message", { todo: "#46 L4" }, () => {
  const storage = fakeStorage();
  storage.setItem(DESIGNS_KEY, "{not json");
  assert.throws(() => readDesign("CTQ-1234ABCD", storage), {
    message: "Saved designs in this browser can't be read.",
  });
});

test("deleteRequest also removes the request's design", { todo: "#46 L4" }, () => {
  const storage = fakeStorage();
  const saved = saveRequest(request(fields), storage);
  saveDesign(design(saved.reference), storage);
  deleteRequest(saved.reference, storage);
  assert.equal(readDesign(saved.reference, storage), null);
});

test("clearRequests also removes all designs", { todo: "#46 L4" }, () => {
  const storage = fakeStorage();
  saveDesign(design(), storage);
  clearRequests(storage);
  assert.equal(storage.getItem(DESIGNS_KEY), null);
});

test("updateRequest adds a back color and stores the repriced request", { todo: "#46 L4" }, () => {
  const storage = fakeStorage();
  const before = s1SavedRequest();
  storage.setItem(STORAGE_KEY, JSON.stringify([before]));
  updateRequest(before.reference, { backColors: 1 }, editorToday, storage);
  const updated = readRequests(storage)[0];
  assert.equal(updated.totalCents, 35500);
  assert.ok(updated.lines.some((line) => line.kind === "back"));
  assert.equal(updated.reference, before.reference);
  assert.equal(updated.club, before.club);
  assert.equal(updated.savedAt, before.savedAt);
  assert.equal(new Date(updated.updatedAt).toISOString(), updated.updatedAt);
});

test("updateRequest rejects an event 5 days away and leaves the request unchanged", { todo: "#46 L4" }, () => {
  const storage = fakeStorage();
  const saved = s1SavedRequest();
  storage.setItem(STORAGE_KEY, JSON.stringify([saved]));
  const before = readRequests(storage);
  const fiveDaysBeforeEvent = new Date(2026, 11, 17);
  const expected = validate(saved, fiveDaysBeforeEvent).find((error) => error.field === "eventDate").message;
  assert.throws(() => updateRequest(saved.reference, { backColors: 1 }, fiveDaysBeforeEvent, storage), {
    message: expected,
  });
  assert.deepEqual(readRequests(storage), before);
});

test("updateRequest rejects an unknown reference", { todo: "#46 L4" }, () => {
  assert.throws(() => updateRequest("CTQ-00000000", { backColors: 1 }, editorToday, fakeStorage()), {
    message: "That request isn't saved in this browser.",
  });
});
