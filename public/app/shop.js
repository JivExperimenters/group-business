// Shop Requests: what Elena, the print shop estimator, sees. Task T7, issue #27.
// Lists every request saved in this browser by A and B. Nothing is sent anywhere.
import { readRequests, clearRequests } from "./storage.js";
import { formatMoney, formatDay } from "./ui.js";

const list = document.querySelector("[data-shop-list]");
const clearButton = document.querySelector("[data-clear]");

// TODO (T7): fill `list` from readRequests(), which is already newest first.
//   Each row: reference, club, quantity, formatDay(eventDate), a Rush badge when timing is "rush",
//   formatMoney(totalCents), and the A/B tag from `version`. Check S4 in plan.md for the exact expected result.
//   readRequests() throws when the saved data can't be read: show that message instead of a broken page.
//   With no requests, show "No requests yet." (S4).
//   Shortcut: mountMyRequests(list) from ui.js already draws these rows, with Find by Reference and the
//   unreadable-data message. Its empty text is "No saved requests in this browser yet.", so update S4 if you use it.

clearButton.addEventListener("click", () => {
  // TODO (T7): ask first with confirm(), then clearRequests() and redraw the list.
});
