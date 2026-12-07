// Types for storage.js (task T4, issue #24). storage.test.js covers each function.
import type { RequestFields, SavedRequest } from "./types"

export const STORAGE_KEY: "clubthread:requests:v1"

/** Saved requests, newest first, validated for string reference, standard/rush timing and finite totalCents. Throws "Saved requests in this browser can't be read." on any storage access, JSON or validation failure. */
export function readRequests(storage?: Storage): SavedRequest[]

/** Saves the request (keeps the newest 30) and returns it with its CTQ- reference. Throws if storage is full or blocked. */
export function saveRequest(fields: RequestFields, storage?: Storage): SavedRequest

/** Removes only this app's saved requests. */
export function clearRequests(storage?: Storage): void

/** Removes the one request with this reference; unknown references change nothing. Throws if storage can't be read or written. */
export function deleteRequest(reference: string, storage?: Storage): void
