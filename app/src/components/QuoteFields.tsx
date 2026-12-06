import { cloneElement, type ChangeEvent } from "react";

export type QuoteInput = { club: string; blank: string; quantity: number; frontColors: number; backColors: number; eventDate: string };
type Props = { value: QuoteInput; onChange: (next: QuoteInput) => void; errors?: Record<string, string>; only?: string[] };

export function QuoteFields({ value, onChange, errors = {}, only }: Props) {
  const update = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value: nextValue } = event.currentTarget;
    onChange({ ...value, [name]: ["quantity", "frontColors", "backColors"].includes(name) ? (nextValue === "" ? Number.NaN : Number(nextValue)) : nextValue });
  };
  const fields = [
    { name: "club", label: "Club Name", hint: "A made-up name is fine for this demo.", control: <input id="club" name="club" value={value.club} onChange={update} maxLength={60} autoComplete="off" required /> },
    { name: "blank", label: "Shirt", control: <select id="blank" name="blank" value={value.blank} onChange={update} required><option value="">Pick a shirt</option><option value="standard">Standard tee</option><option value="heavyweight">Heavyweight tee</option><option value="longsleeve">Long-sleeve tee</option></select> },
    { name: "quantity", label: "Quantity", hint: "12 to 300 shirts.", control: <input id="quantity" name="quantity" type="number" min="12" max="300" step="1" inputMode="numeric" value={Number.isNaN(value.quantity) ? "" : value.quantity} onChange={update} required /> },
    { name: "frontColors", label: "Front Colors", control: <select id="frontColors" name="frontColors" value={value.frontColors} onChange={update}><option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option></select> },
    { name: "backColors", label: "Back Colors", control: <select id="backColors" name="backColors" value={value.backColors} onChange={update}><option value="0">None</option><option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option></select> },
    { name: "eventDate", label: "Event Date", hint: "The day you need the shirts.", control: <input id="eventDate" name="eventDate" type="date" value={value.eventDate} onChange={update} required /> },
  ];
  return <div className="grid gap-4 sm:grid-cols-2">
    {fields.filter(({ name }) => !only || only.includes(name)).map(({ name, label, hint, control }) => <div className="field" key={name}>
      <label htmlFor={name}>{label}</label>{hint && <p className="field-hint" id={`${name}-hint`}>{hint}</p>}
      {cloneElement(control, { "aria-invalid": errors[name] ? "true" : undefined, "aria-describedby": `${hint ? `${name}-hint ` : ""}${errors[name] ? `${name}-error` : ""}` || undefined })}
      {errors[name] && <p className="field-error" id={`${name}-error`}>{errors[name]}</p>}
    </div>)}
  </div>;
}
