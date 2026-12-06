import { useState } from "react";
import { RequestItem } from "./RequestItem";
import { Button } from "./ui";
import type { SavedRequest } from "../lib/presentation";

export function MyRequests({ requests, error, onClear }: { requests: SavedRequest[]; error: string; onClear: () => void }) {
  const [query, setQuery] = useState("");
  const shown = requests.filter((item) => item.reference.toLowerCase().includes(query.trim().toLowerCase()));
  return <section className="mt-12" aria-labelledby="requests-heading">
    <div className="flex flex-wrap items-end justify-between gap-3"><div><p className="eyebrow">Saved In This Browser</p><h2 id="requests-heading" className="text-2xl font-bold">My Requests</h2></div>{requests.length > 0 && <label className="search-label">Find By Reference<input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="CTQ-…" /></label>}</div>
    {error ? <div className="error-box mt-4" role="alert"><p>{error}</p><Button variant="outline" className="mt-3" onClick={onClear}>Clear Demo Data</Button></div> : shown.length ? <ul className="mt-4 grid list-none gap-3 p-0">{shown.map((item) => <RequestItem key={item.reference} item={item} />)}</ul> : <p className="mt-4 rounded-2xl bg-cream p-5 text-muted">{query ? "No request with that reference." : "No requests yet."}</p>}
  </section>;
}
