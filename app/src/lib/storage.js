// Saved quote requests, kept in the browser's localStorage so a request is still
// there after a reload.
//
// Adapted from the class starter's prototype-storage.js (readRecords / saveRecord).
// What changed:
//   - one fixed key, "clubthread:requests:v1", instead of a key passed in
//   - references start with "CTQ-" instead of "DEMO-"
//   - every record gets a `savedAt` ISO timestamp and a `status` of "Pending"
//   - the error message says "Saved requests in this browser can't be read."
//   - invalid JSON becomes that same error (the starter let JSON.parse throw its own)
//   - added clearRequests so the page can recover from unreadable data

import { DESIGN_MAX_CHARS, priceChange } from "./design.js";

/** The one localStorage key this app uses. */
export const STORAGE_KEY = "clubthread:requests:v1";

/** The one localStorage key for shirt designs, stored as an object by reference. */
export const DESIGNS_KEY = "clubthread:designs:v1";

/** The newest requests we keep; older ones fall off the end. */
const MAX_REQUESTS = 30;

/**
 * Read every saved request, newest first, checking each entry's reference, timing and total.
 * @param {Storage} [storage] Where to read from. Defaults to localStorage.
 * @returns {object[]} The saved requests, or [] when nothing is saved yet.
 * @throws {Error} "Saved requests in this browser can't be read." on any storage access,
 *   JSON or data validation failure. Entries must be non-null objects with a string
 *   reference, standard or rush timing, and a finite totalCents number.
 */
export function readRequests(storage) {
  try {
    const saved = (storage ?? localStorage).getItem(STORAGE_KEY);
    if (!saved) return [];

    const requests = JSON.parse(saved);
    if (!Array.isArray(requests) || !requests.every((request) =>
      request !== null && typeof request === "object" &&
      typeof request.reference === "string" &&
      (request.timing === "standard" || request.timing === "rush") &&
      Number.isFinite(request.totalCents)
    )) {
      throw new Error("Saved requests in this browser can't be read.");
    }
    return requests;
  } catch {
    throw new Error("Saved requests in this browser can't be read.");
  }
}

/**
 * Save one request at the front of the list. Keeps at most 30 requests.
 * Does not catch storage errors: if the browser blocks or has no room for the
 * write, the error goes to the caller.
 * @param {object} fields The request details (version, club, blank, quantity, and so on).
 * @param {Storage} [storage] Where to save. Defaults to localStorage.
 * @returns {object} The saved record: the fields plus `reference`, `savedAt` and `status`.
 */
export function saveRequest(fields, storage = localStorage) {
  const reference = "CTQ-" + crypto.randomUUID().slice(0, 8).toUpperCase();
  const record = {
    reference,
    savedAt: new Date().toISOString(),
    ...fields,
    status: "Pending",
  };
  const requests = [record, ...readRequests(storage)].slice(0, MAX_REQUESTS);
  storage.setItem(STORAGE_KEY, JSON.stringify(requests));
  return record;
}

/**
 * Remove every saved request. Only touches this app's key.
 * @param {Storage} [storage] Where to clear. Defaults to localStorage.
 */
// TODO #46 L4: clearRequests must also remove DESIGNS_KEY.
export function clearRequests(storage = localStorage) {
  storage.removeItem(STORAGE_KEY);
}

/**
 * Remove the one request with this reference. Unknown references change nothing.
 * Read and write errors go to the caller, like saveRequest.
 * @param {string} reference The request's "CTQ-" reference.
 * @param {Storage} [storage] Where to delete from. Defaults to localStorage.
 */
// TODO #46 L4: deleteRequest must also remove that request's design.
export function deleteRequest(reference, storage = localStorage) {
  const requests = readRequests(storage).filter((request) => request.reference !== reference);
  storage.setItem(STORAGE_KEY, JSON.stringify(requests));
}

/** Save a design under its request reference. */
export function saveDesign(design, storage = localStorage) {
  throw new Error("Not implemented yet: see storage.test.js (#46 L4)");
}

/** Read one saved design, or null when its reference is unknown. */
export function readDesign(reference, storage = localStorage) {
  throw new Error("Not implemented yet: see storage.test.js (#46 L4)");
}

/** Remove only the saved design with this reference. */
export function deleteDesign(reference, storage = localStorage) {
  throw new Error("Not implemented yet: see storage.test.js (#46 L4)");
}

/** Reprice and save one request after its color counts change. */
export function updateRequest(reference, counts, today = new Date(), storage = localStorage) {
  throw new Error("Not implemented yet: see storage.test.js (#46 L4)");
}
