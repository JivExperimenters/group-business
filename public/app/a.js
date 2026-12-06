// Version A: Estimate Beside the Form. Task T5, issue #25.
// The estimate beside the form updates as the visitor types; one Save button at the end.
// b.js is a working example of every step below, built on the same shared modules.
import { daysUntil, timingFor, validate, estimate } from "./quote.js";
import { saveRequest } from "./storage.js";
import {
  readForm,
  clearErrors,
  showErrors,
  renderTiming,
  renderEstimate,
  renderReceipt,
  mountMyRequests,
} from "./ui.js";

const form = document.querySelector("#estimate-form form");
const formSection = document.getElementById("estimate-form");
const estimatePanel = document.querySelector("[data-estimate]");
const timingBox = form.querySelector("[data-timing]");
const receipt = document.getElementById("receipt");
const again = document.querySelector("[data-again]");
const rulesProblem = document.querySelector("[data-rules-problem]");
const saveProblem = document.querySelector("[data-save-problem]");
const myRequests = document.querySelector("[data-my-requests]");

// TODO (T5): on every "input" event on the form, refresh the panel beside it:
//   - renderEstimate(estimatePanel, estimate(readForm(form), new Date()))
//   - the date check under Event Date: renderTiming(timingBox, timing, days), as showDateTiming() in b.js does.
//   quote.js throws until T3 is built. Wrap each call like rules() in b.js so the message shows in rulesProblem.

form.addEventListener("submit", (event) => {
  event.preventDefault(); // stops the browser reloading the page with the form values in the address bar
  // TODO (T5): save, as save() in b.js does, with version "A":
  //   1. validate(readForm(form), now). Errors: showErrors(form, errors) and stop. Every other value stays (S5).
  //   2. saveRequest({ version: "A", ...input, timing, lines, totalCents, perShirtCents }) inside try/catch.
  //      A throw shows saveProblem with b.js's message and stops.
  //   3. Hide formSection, renderReceipt(receipt, record), show receipt and again,
  //      focus the receipt's h2, then mountMyRequests(myRequests) to refresh the list.
});

// TODO (T5): the button inside `again` starts over, as startAnother() in b.js does.

mountMyRequests(myRequests);
