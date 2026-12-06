import { useEffect, useMemo, useRef, useState } from "react";
import { daysUntil, estimate as makeEstimate, timingFor, validate } from "./lib/quote.js";
import { readRequests, saveRequest, clearRequests } from "./lib/storage.js";
import type { Estimate, SavedRequest } from "./lib/presentation";
import { QuoteFields, type QuoteInput } from "./components/QuoteFields";
import { EstimateCard } from "./components/EstimateCard";
import { MyRequests } from "./components/MyRequests";
import { Receipt } from "./components/Receipt";
import { RequestItem } from "./components/RequestItem";
import { Button, Card } from "./components/ui";
import { ShopPage } from "./pages/ShopPage";

const blankInput = (): QuoteInput => ({ club: "", blank: "", quantity: Number.NaN, frontColors: 1, backColors: 0, eventDate: "" });
const currentPage = () => window.location.pathname.split("/").filter(Boolean).at(-1)?.replace(/\.html$/, "") ?? "index";
const allFields = ["club", "blank", "quantity", "frontColors", "backColors", "eventDate"];
const restFields = allFields.filter((field) => field !== "eventDate");

function useRequests() {
  const [requests, setRequests] = useState<SavedRequest[]>([]);
  const [storageError, setStorageError] = useState("");
  const refresh = () => {
    try { setRequests(readRequests() as SavedRequest[]); setStorageError(""); }
    catch (error) { setRequests([]); setStorageError(error instanceof Error ? error.message : "Saved requests in this browser can't be read."); }
  };
  useEffect(refresh, []);
  const clear = () => {
    try { clearRequests(); refresh(); }
    catch (error) { setStorageError(error instanceof Error ? error.message : "Demo data could not be cleared in this browser."); }
  };
  return { requests, storageError, refresh, clear };
}

function SiteHeader() {
  return <header className="site-header"><a className="brand" href="./" aria-label="ClubThread Quotes home"><span className="brand-mark" aria-hidden="true">C</span><span>ClubThread <em>Quotes</em></span></a><span className="demo-flag">Class Demo · Prices Are Made Up</span></header>;
}
function SiteFooter() {
  return <footer className="site-footer"><p>ClubThread Quotes is an IS117 class project by Jivitesh Duddu and Minh Nguyen. Nothing is printed, charged or sent anywhere.</p><p><a href="../../">Project Record</a><span aria-hidden="true"> · </span><a href="https://github.com/JivExperimenters/group-business/issues">Issues</a></p></footer>;
}
function Hero({ version }: { version?: "A" | "B" }) {
  return <section className="hero-grid"><div><p className="eyebrow">A Calmer Way To Plan Club Shirts</p><h1>Price the shirts, then ask for the money.</h1><p className="lede">Enter five shirt details to get an itemized demo estimate and see if the shirts can arrive in time. Nothing is printed or charged.</p>{version && <p className="version-chip">Version {version} · {version === "A" ? "Estimate Beside the Form" : "Date First, Three Steps"}</p>}</div><div className="hero-sample"><EstimateCard estimate={{ lines: [{ kind: "blank", label: "Blank: 40 × Standard tee", cents: 16000 }, { kind: "front", label: "Front print: 2 colors × 40", cents: 10000 }, { kind: "setup", label: "Screen setup: 2 screens", cents: 3000 }, { kind: "timing", label: "Standard timing", cents: 0 }], subtotalCents: 29000, totalCents: 29000, perShirtCents: 725, timing: "standard", daysAway: 30 }} /></div></section>;
}

function QuotePage({ version }: { version: "A" | "B" }) {
  const [input, setInput] = useState<QuoteInput>(blankInput);
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState("");
  const [record, setRecord] = useState<SavedRequest | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const pendingField = useRef<string | null>(null);
  const { requests, storageError, refresh, clear } = useRequests();
  const now = new Date();
  const daysAway = input.eventDate ? daysUntil(input.eventDate, now) : null;
  const timing = daysAway !== null && Number.isFinite(daysAway) ? timingFor(daysAway) : null;
  const liveEstimate = useMemo(() => makeEstimate(input, now) as Estimate | null, [input]);
  const errorsFrom = (fields: string[]) => Object.fromEntries((validate(input, new Date()) as { field: string; message: string }[]).filter((error) => fields.includes(error.field)).map((error) => [error.field, error.message]));

  useEffect(() => { document.title = `Version ${version}: ${version === "A" ? "Estimate Beside the Form" : "Date First"} · ClubThread Quotes`; }, [version]);
  useEffect(() => {
    if (version !== "B") return;
    heading.current?.focus();
    if (pendingField.current) {
      document.getElementById(pendingField.current)?.focus();
      pendingField.current = null;
    }
  }, [step, version]);

  const updateInput = (next: QuoteInput) => { setInput(next); setErrors({}); };
  const focusFirstError = (nextErrors: Record<string, string>) => { const first = allFields.find((field) => nextErrors[field]); if (first) document.getElementById(first)?.focus(); };
  const moveNext = () => {
    const fields = step === 1 ? ["eventDate"] : restFields;
    const nextErrors = errorsFrom(fields);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) { focusFirstError(nextErrors); return; }
    setStep((current) => current + 1);
  };
  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (version === "B" && step < 3) { moveNext(); return; }
    const nextErrors = errorsFrom(allFields);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      const first = allFields.find((field) => nextErrors[field]);
      if (version === "B") {
        setStep("eventDate" in nextErrors ? 1 : 2);
        pendingField.current = first ?? null;
      } else focusFirstError(nextErrors);
      return;
    }
    const freshEstimate = makeEstimate(input, new Date()) as Estimate | null;
    if (!freshEstimate) return;
    try {
      const saved = saveRequest({ version, ...input, timing: freshEstimate.timing, lines: freshEstimate.lines, totalCents: freshEstimate.totalCents, perShirtCents: freshEstimate.perShirtCents }) as SavedRequest;
      setRecord(saved); setSubmitError(""); refresh();
    } catch { setSubmitError("Couldn't save in this browser. Your estimate is still here; print it instead."); }
  };
  const restart = () => { setInput(blankInput()); setStep(1); setErrors({}); setSubmitError(""); setRecord(null); };
  const stepHeading = version === "B" ? (step === 1 ? "When Is Your Event?" : step === 2 ? "Your Shirts" : "Review Your Estimate") : "Your Estimate";

  return <main className="mx-auto max-w-6xl px-5 pb-16 pt-8 sm:px-8">
    <Hero version={version} />
    {record ? <><Receipt record={record} /><Button variant="outline" className="no-print mt-4" onClick={restart}>Start Another Estimate</Button></> : <section id="estimate-form" className="quote-section" aria-labelledby="form-heading">
      {version === "B" && <p className="step-count" aria-live="polite">Step {step} of 3</p>}
      <div className="quote-grid">
        <form noValidate onSubmit={submit}>
          <h2 id="form-heading" ref={heading} tabIndex={-1}>{stepHeading}</h2>
          {Object.keys(errors).length > 0 && <div className="error-box" role="alert"><ul>{Object.values(errors).map((message) => <li key={message}>{message}</li>)}</ul></div>}
          {version === "A" ? <QuoteFields value={input} onChange={updateInput} errors={errors} /> : step === 1 ? <QuoteFields value={input} only={["eventDate"]} onChange={(next) => setInput({ ...input, eventDate: next.eventDate })} errors={errors} /> : step === 2 ? <QuoteFields value={input} only={restFields} onChange={(next) => setInput({ ...next, eventDate: input.eventDate })} errors={errors} /> : <EstimateCard estimate={liveEstimate} daysAway={daysAway} />}
          {version === "B" && step === 1 && <p className="timing-note" aria-live="polite">{timing === "rush" ? `Rush: ${daysAway} days away. Rush adds 15% to the order.` : timing === "standard" ? `Standard timing fits: ${daysAway} days away.` : timing === "too-soon" ? "Pick a date at least 7 days from today." : "Enter your event date to see the timing."}</p>}
          {version === "A" && <div className="mobile-total" aria-live="polite">Current Total <strong>{liveEstimate ? `$${(liveEstimate.totalCents / 100).toFixed(2)}` : "—"}</strong></div>}
          <div className="step-actions">
            {version === "B" && step > 1 && <Button type="button" variant="outline" onClick={() => setStep((current) => current - 1)}>Back</Button>}
            {version === "B" && step < 3 ? <Button type="button" onClick={moveNext}>Next</Button> : <Button type="submit">Save This Request</Button>}
          </div>
          {submitError && <p className="error-box mt-4" role="alert">{submitError}</p>}
        </form>
        {version === "A" && <aside className="sticky-estimate"><EstimateCard estimate={liveEstimate} daysAway={daysAway} /></aside>}
        {version === "B" && step === 1 && <aside className="timing-aside"><p className="eyebrow">Timing Check</p><p className="text-muted">Standard timing is 14 or more days. Rush adds 15% at 7 to 13 days. A date under 7 days away is too soon.</p></aside>}
      </div>
    </section>}
    {storageError && <div className="error-box mt-6" role="alert"><p>{storageError}</p><Button variant="outline" className="mt-3" onClick={clear}>Clear Demo Data</Button></div>}
    <MyRequests requests={requests} error={storageError} onClear={clear} />
  </main>;
}

function HomePage() {
  useEffect(() => { document.title = "ClubThread Quotes · Class Demo"; }, []);
  return <main className="mx-auto max-w-6xl px-5 pb-16 pt-8 sm:px-8"><Hero /><section className="mt-8 grid gap-4 md:grid-cols-3">{[{ href: "a.html", label: "Version A", title: "Estimate Beside the Form", text: "See the form and a live itemized estimate together." }, { href: "b.html", label: "Version B", title: "Date First, Three Steps", text: "Check timing, add shirt details, then review." }, { href: "shop.html", label: "Shop View", title: "Shop Requests", text: "Find requests saved in this browser." }].map((item) => <a href={item.href} key={item.href} className="launch-card"><p className="eyebrow">{item.label}</p><h2>{item.title}</h2><p>{item.text}</p><span>Open View <span aria-hidden="true">→</span></span></a>)}</section><div className="mt-5"><a className="text-link" href="styleguide.html">Explore the style guide</a></div><div className="mt-10"><EstimateCard estimate={{ lines: [{ kind: "blank", label: "Blank: 40 × Standard tee", cents: 16000 }, { kind: "front", label: "Front print: 2 colors × 40", cents: 10000 }, { kind: "setup", label: "Screen setup: 2 screens", cents: 3000 }, { kind: "timing", label: "Standard timing", cents: 0 }], subtotalCents: 29000, totalCents: 29000, perShirtCents: 725, timing: "standard", daysAway: 30 }} /></div></main>;
}

function StyleGuidePage() {
  const sample = { lines: [{ kind: "blank", label: "Blank: 40 × Standard tee", cents: 16000 }, { kind: "front", label: "Front print: 2 colors × 40", cents: 10000 }, { kind: "setup", label: "Screen setup: 2 screens", cents: 3000 }, { kind: "timing", label: "Standard timing", cents: 0 }], subtotalCents: 29000, totalCents: 29000, perShirtCents: 725, timing: "standard" as const, daysAway: 30 };
  useEffect(() => { document.title = "Style Guide · ClubThread Quotes"; }, []);
  return <main className="mx-auto max-w-6xl px-5 pb-16 pt-10 sm:px-8"><p className="eyebrow">Warm Campus Design System</p><h1 className="text-4xl font-bold">Style Guide</h1><p className="mt-3 max-w-2xl text-muted">Shared colors, type, buttons and estimate components for every view.</p><div className="guide-grid mt-8"><Card><h2>Color</h2><div className="swatches"><span style={{ background: "var(--paper)" }}>Cream</span><span style={{ background: "var(--campus)", color: "white" }}>Campus Green</span><span style={{ background: "var(--ink)", color: "white" }}>Ink</span><span style={{ background: "var(--amber)" }}>Rush</span></div></Card><Card><h2>Type</h2><p className="guide-large">Figtree for friendly clarity.</p><p>Body copy stays comfortable to scan, with tabular numbers for prices.</p></Card><Card><h2>Buttons</h2><div className="flex flex-wrap gap-3"><Button>Primary Action</Button><Button variant="outline">Secondary</Button></div></Card><Card><h2>Badge</h2><div className="flex flex-wrap gap-2"><span className="status standard">Standard</span><span className="status rush">Rush</span><span className="status soon">Too Soon</span></div></Card><Card className="guide-estimate"><h2>Estimate Card</h2><EstimateCard estimate={sample} /></Card><Card><h2>Request Row</h2><ul className="list-none p-0"><RequestItem item={{ reference: "CTQ-SAMPLE01", version: "B", club: "Robotics Club", blank: "standard", quantity: 40, frontColors: 2, backColors: 0, eventDate: "2027-01-04", timing: "standard", lines: sample.lines, totalCents: 29000, perShirtCents: 725, savedAt: "", status: "Pending" }} /></ul></Card></div></main>;
}

export function App() {
  const page = currentPage();
  return <><a href="#main" className="skip-link">Skip To Content</a><SiteHeader />{page === "a" ? <QuotePage version="A" /> : page === "b" ? <QuotePage version="B" /> : page === "shop" ? <ShopPage /> : page === "styleguide" ? <StyleGuidePage /> : <HomePage />}<SiteFooter /></>;
}
