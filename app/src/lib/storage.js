import { DESIGN_MAX_CHARS, priceChange } from "./design.js";

export const STORAGE_KEY = "clubthread:requests:v1";
export const DESIGNS_KEY = "clubthread:designs:v1";
const MAX_REQUESTS = 30;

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

export function clearRequests(storage = localStorage) {
  storage.removeItem(STORAGE_KEY);
  storage.removeItem(DESIGNS_KEY);
}

export function deleteRequest(reference, storage = localStorage) {
  const requests = readRequests(storage).filter((request) => request.reference !== reference);
  storage.setItem(STORAGE_KEY, JSON.stringify(requests));
  deleteDesign(reference, storage);
}

function readDesignsMap(storage = localStorage) {
  try {
    const saved = (storage ?? localStorage).getItem(DESIGNS_KEY);
    if (!saved) return {};
    const parsed = JSON.parse(saved);
    if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("Saved designs in this browser can't be read.");
    }
    return parsed;
  } catch {
    throw new Error("Saved designs in this browser can't be read.");
  }
}

export function saveDesign(design, storage = localStorage) {
  if (JSON.stringify(design).length > DESIGN_MAX_CHARS) {
    throw new Error("This design is too large to save. Try a smaller logo.");
  }
  const map = readDesignsMap(storage);
  const nextMap = { ...map, [design.reference]: design };
  storage.setItem(DESIGNS_KEY, JSON.stringify(nextMap));
}

export function readDesign(reference, storage = localStorage) {
  const map = readDesignsMap(storage);
  return Object.hasOwn(map, reference) ? map[reference] : null;
}

export function deleteDesign(reference, storage = localStorage) {
  const map = readDesignsMap(storage);
  if (!Object.hasOwn(map, reference)) return;
  const nextMap = { ...map };
  delete nextMap[reference];
  storage.setItem(DESIGNS_KEY, JSON.stringify(nextMap));
}

export function updateRequest(reference, counts, today = new Date(), storage = localStorage) {
  const requests = readRequests(storage);
  const idx = requests.findIndex((r) => r.reference === reference);
  if (idx === -1) {
    throw new Error("That request isn't saved in this browser.");
  }
  const existing = requests[idx];
  const next = priceChange(existing, counts, today);
  if (!next.ok) {
    throw new Error(next.message);
  }
  const updated = {
    ...existing,
    frontColors: counts.frontColors ?? existing.frontColors,
    backColors: counts.backColors ?? existing.backColors,
    lines: next.estimate.lines,
    totalCents: next.estimate.totalCents,
    perShirtCents: next.estimate.perShirtCents,
    timing: next.estimate.timing,
    updatedAt: new Date().toISOString(),
  };
  const nextRequests = [...requests];
  nextRequests[idx] = updated;
  storage.setItem(STORAGE_KEY, JSON.stringify(nextRequests));
  return updated;
}