// Types for storage.js (task T4, issue #24). storage.test.js covers each function.
import type { Design, RequestFields, SavedRequest } from "./types"

export const STORAGE_KEY: "clubthread:requests:v1"
export const DESIGNS_KEY: "clubthread:designs:v1"

/** Saved requests, newest first, validated for string reference, standard/rush timing and finite totalCents. Throws "Saved requests in this browser can't be read." on any storage access, JSON or validation failure. */
export function readRequests(storage?: Storage): SavedRequest[]

/** Saves the request (keeps the newest 30) and returns it with its CTQ- reference. Throws if storage is full or blocked. */
export function saveRequest(fields: RequestFields, storage?: Storage): SavedRequest

/** Removes only this app's saved requests, and (#46 L4) every saved design under DESIGNS_KEY. */
export function clearRequests(storage?: Storage): void

/** Removes the one request with this reference, and (#46 L4) its saved design; unknown references change nothing. Throws if storage can't be read or written. */
export function deleteRequest(reference: string, storage?: Storage): void

/** Stores the design under its reference. If its JSON is over DESIGN_MAX_CHARS, stores nothing and throws "This design is too large to save. Try a smaller logo." Any storage failure throws "Designs in this browser can't be saved." */
export function saveDesign(design: Design, storage?: Storage): void

/** Returns the design for the reference, or null when it is unknown. Unreadable JSON throws "Saved designs in this browser can't be read." */
export function readDesign(reference: string, storage?: Storage): Design | null

/** Removes only the design with this reference. */
export function deleteDesign(reference: string, storage?: Storage): void

/** Reprices a saved request with color-count overrides. Unknown references throw "That request isn't saved in this browser." Invalid changes throw validate()'s first message and change nothing. A valid change atomically replaces counts, lines, totals and timing, adds updatedAt, preserves all other fields, saves, and returns the updated request. */
export function updateRequest(
  reference: string,
  counts: { frontColors?: number; backColors?: number },
  today?: Date,
  storage?: Storage,
): SavedRequest
