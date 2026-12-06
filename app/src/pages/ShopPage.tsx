import { useEffect, useState } from "react";
import { clearRequests, readRequests } from "../lib/storage.js";
import type { SavedRequest } from "../lib/presentation";
import { RequestItem } from "../components/RequestItem";
import { Button, Card } from "../components/ui";

export function ShopPage() {
  const [requests, setRequests] = useState<SavedRequest[]>([]);
  const [error, setError] = useState("");
  const load = () => { try { setRequests(readRequests() as SavedRequest[]); setError(""); } catch (caught) { setRequests([]); setError(caught instanceof Error ? caught.message : "Saved requests in this browser can't be read."); } };
  useEffect(() => { document.title = "Shop Requests · ClubThread Quotes"; load(); }, []);
  const clear = () => {
    if (!window.confirm("Delete the demo requests saved in this browser?")) return;
    try { clearRequests(); load(); }
    catch (caught) { setError(caught instanceof Error ? caught.message : "Demo data could not be cleared in this browser."); }
  };
  return <main className="mx-auto max-w-6xl px-5 pb-16 pt-10 sm:px-8"><p className="eyebrow">For The Print Shop</p><h1 className="text-4xl font-bold">Shop Requests</h1><p className="mt-3 max-w-2xl text-muted">Requests saved in this browser, from both estimate versions. All prices and records are for a class demo.</p>
    {error ? <div className="error-box mt-8" role="alert"><p>{error}</p></div> : requests.length ? <ul className="mt-8 grid list-none gap-3 p-0">{requests.map((item) => <RequestItem key={item.reference} item={item} />)}</ul> : <Card className="mt-8 text-muted">No requests yet.</Card>}
    <Button variant="outline" className="mt-6" onClick={clear}>Clear Demo Data</Button>
  </main>;
}
