import { test } from "node:test";
import assert from "node:assert/strict";
import {
  STORAGE_KEY,
  readRequests,
  saveRequest,
  clearRequests,
  deleteRequest,
} from "./storage.js";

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
