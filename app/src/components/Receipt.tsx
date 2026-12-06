import { useEffect, useRef } from "react";
import { Button, Card } from "./ui";
import { EstimateCard } from "./EstimateCard";
import { formatDay, type SavedRequest } from "../lib/presentation";

export function Receipt({ record }: { record: SavedRequest }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus(), []);
  return <Card className="receipt mt-6">
    <p className="eyebrow">Request Saved</p><h2 ref={heading} tabIndex={-1} className="mt-1 text-2xl font-bold">Your Demo Receipt</h2>
    <p className="mt-3 text-muted">Reference <strong className="text-ink">{record.reference}</strong></p>
    <dl className="receipt-facts mt-5 grid gap-3 sm:grid-cols-2"><div><dt>Club</dt><dd>{record.club}</dd></div><div><dt>Shirts</dt><dd>{record.quantity} {record.blank === "longsleeve" ? "Long-sleeve tee" : record.blank === "heavyweight" ? "Heavyweight tee" : "Standard tee"}</dd></div><div><dt>Event Date</dt><dd>{formatDay(record.eventDate)}</dd></div><div><dt>Status</dt><dd>{record.status}</dd></div></dl>
    <div className="mt-5"><EstimateCard estimate={{ lines: record.lines, subtotalCents: record.totalCents, totalCents: record.totalCents, perShirtCents: record.perShirtCents, timing: record.timing, daysAway: null }} /></div>
    <p className="mt-4 text-sm text-muted">Demo estimate, not an invoice. Prices are made up for a class project.</p><p className="mt-1 text-sm">Print this for your funding request, and keep the reference to find it again.</p>
    <Button className="no-print mt-5" onClick={() => window.print()}>Print for Your Funding Request</Button>
  </Card>;
}
