// Version B: Date First, Three Steps.
// Step 1 asks the event date and answers at once, step 2 takes the shirt details,
// step 3 shows the itemized estimate and saves the request.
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
const receipt = document.getElementById("receipt");
const again = document.querySelector("[data-again]");
const rulesProblem = document.querySelector("[data-rules-problem]");
const saveProblem = document.querySelector("[data-save-problem]");
const myRequests = document.querySelector("[data-my-requests]");
const stepCount = form.querySelector(".step-count");
const timingBox = form.querySelector("[data-timing]");
const timingReview = form.querySelector("[data-timing-review]");
const estimateBox = form.querySelector("[data-estimate]");
const steps = [...form.querySelectorAll("fieldset[data-step]")];

const STEP_FIELDS = {
  1: ["eventDate"],
  2: ["club", "blank", "quantity", "frontColors", "backColors"],
  3: [],
};

let step = 1;

/**
 * Call into quote.js. If it throws, show the message in the page and return null
 * so nothing else breaks.
 * @param {Function} rule
 * @param {...any} args
 * @returns {any} The rule's result, or null when it threw.
 */
function rules(rule, ...args) {
  try {
    rulesProblem.hidden = true;
    return rule(...args);
  } catch (error) {
    rulesProblem.textContent = error.message;
    rulesProblem.hidden = false;
    return null;
  }
}

/**
 * Show one step, update "Step N of 3", and optionally focus the step's heading.
 * @param {number} n 1, 2 or 3
 * @param {boolean} [focusHeading]
 */
function showStep(n, focusHeading = true) {
  step = n;
  for (const fieldset of steps) fieldset.hidden = Number(fieldset.dataset.step) !== n;
  stepCount.textContent = `Step ${n} of 3`;
  if (focusHeading) steps[n - 1].querySelector("h2").focus();
}

/** @returns {{field: string, message: string}[]} validate()'s errors for these fields only. */
function errorsFor(fields) {
  const errors = rules(validate, readForm(form), new Date());
  return (errors ?? []).filter((error) => fields.includes(error.field));
}

function showDateTiming() {
  const date = form.elements.eventDate.value;
  const days = date ? rules(daysUntil, date, new Date()) : null;
  const timing = days === null ? null : rules(timingFor, days);
  renderTiming(timingBox, timing, days);
}

function renderReview() {
  const est = rules(estimate, readForm(form), new Date());
  renderEstimate(estimateBox, est);
  renderTiming(timingReview, est ? est.timing : null, est ? est.daysAway : null);
}

/** Next from step 1 or 2: stay and show errors, or move on. */
function goNext() {
  const errors = errorsFor(STEP_FIELDS[step]);
  if (errors.length) {
    showErrors(form, errors);
    return;
  }
  clearErrors(form);
  showStep(step + 1);
  if (step === 3) renderReview();
}

function save() {
  const input = readForm(form);
  const now = new Date();
  const errors = rules(validate, input, now);
  if (errors === null) return;
  if (errors.length) {
    const target = Number(Object.keys(STEP_FIELDS).find((n) => STEP_FIELDS[n].includes(errors[0].field)));
    showStep(target, false);
    showErrors(form, errors);
    return;
  }
  const est = rules(estimate, input, now);
  if (est === null) return;

  let record;
  try {
    record = saveRequest({
      version: "B",
      ...input,
      timing: est.timing,
      lines: est.lines,
      totalCents: est.totalCents,
      perShirtCents: est.perShirtCents,
    });
  } catch {
    saveProblem.textContent = "Couldn't save in this browser. Your estimate is still here; print it instead.";
    saveProblem.hidden = false;
    return;
  }

  saveProblem.hidden = true;
  formSection.hidden = true;
  renderReceipt(receipt, record);
  receipt.hidden = false;
  again.hidden = false;
  receipt.querySelector("h2").focus();
  mountMyRequests(myRequests);
}

function startAnother() {
  form.reset();
  clearErrors(form);
  renderTiming(timingBox, null, null);
  renderTiming(timingReview, null, null);
  renderEstimate(estimateBox, null);
  rulesProblem.hidden = true;
  saveProblem.hidden = true;
  receipt.replaceChildren();
  receipt.hidden = true;
  again.hidden = true;
  formSection.hidden = false;
  showStep(1);
}

form.elements.eventDate.addEventListener("input", showDateTiming);
form.elements.eventDate.addEventListener("change", showDateTiming);

for (const button of form.querySelectorAll("[data-next]")) button.addEventListener("click", goNext);
for (const button of form.querySelectorAll("[data-back]")) {
  button.addEventListener("click", () => showStep(step - 1));
}

// Enter in a field moves on in steps 1 and 2; in step 3 the submit button saves.
form.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && step < 3 && event.target.matches("input, select")) {
    event.preventDefault();
    goNext();
  }
});
form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (step < 3) goNext();
  else save();
});

again.querySelector("button").addEventListener("click", startAnother);

document.querySelector('.hero a[href="#estimate-form"]').addEventListener("click", (event) => {
  event.preventDefault();
  steps[step - 1].querySelector("h2").focus();
});

mountMyRequests(myRequests);
