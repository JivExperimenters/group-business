# ClubThread Quotes: Design System

The source of truth for how every app page looks. Chosen 2026-12-06: **warm campus**, light only, Interface
Product hero. Tokens live in `src/index.css`; components are shadcn (Radix, Maia preset) in `src/components/ui/`.
A and B must look identical (decision D2): only the order of the task differs.

## Feel

Student-made but tidy. A cream page, white cards with soft rounded corners, one campus-green accent, friendly
Figtree type. Calm and trustworthy, because a club treasurer is about to ask for money with it. No gradients on
text, no glows, no emoji, no decorative blobs.

## Color (60 / 30 / 10)

| Role | Token / Tailwind class | Use |
| --- | --- | --- |
| Page (60%) | `bg-background` (#fbf7f0 cream) | Every page background |
| Surfaces (30%) | `bg-card` (white), `bg-secondary` (sand) | Cards and panels; sand for the hero panel and quiet areas |
| Accent (10%) | `bg-primary` / `text-primary` (#2f6b4f green) | The ONE primary button per view, the current step, focus rings, links. Nothing else. |
| Text | `text-foreground`, `text-muted-foreground` | Muted for hints, "why" lines, meta |
| Lines | `border-border`, inputs `border-input` | 1px |
| Standard timing | `bg-ok text-ok-foreground` + Check icon | Semantic, not the accent |
| Rush timing | `bg-warn text-warn-foreground` + Clock icon | |
| Too Soon | `bg-bad text-bad-foreground` + AlertCircle icon | |
| Errors | `text-destructive`, shadcn `Alert variant="destructive"` | |

## Type

Figtree Variable for everything (`font-sans`, bundled locally: no font requests to other sites).

| Use | Classes |
| --- | --- |
| Hero H1 | `text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05] text-balance` |
| Page H1 | `text-3xl sm:text-4xl font-extrabold tracking-tight` |
| Section H2 | `text-2xl font-bold tracking-tight` |
| Card / step title | `text-xl font-bold tracking-tight` |
| Lede | `text-lg text-muted-foreground text-pretty max-w-xl` |
| Body | `text-base` |
| Hint, why line, meta | `text-sm text-muted-foreground` |
| Money | always `tabular-nums`; totals `text-2xl font-extrabold` |
| Reference (CTQ-…) | `font-mono font-semibold tracking-wide` |

## Space and shape

- Page container: `mx-auto w-full max-w-6xl px-5 sm:px-8`. Sections `py-12 sm:py-16`; gap between sections at least `mt-16`.
- Cards: shadcn `Card` (rounded, 1px border). Raised cards (hero sample, estimate panel, receipt) add `shadow-lg shadow-foreground/5`.
- Hero panel: `rounded-[2rem] bg-secondary bg-dots` with `p-6 sm:p-10 lg:p-14`.
- Radius comes from `--radius: 0.875rem`; buttons and inputs are pill-shaped (Maia default). Do not square them.

## Touch targets: 44px

- Main buttons: `<Button size="xl">` (h-11). Secondary actions in a row may use `size="lg"`.
- Inputs: `<Input className="h-11 text-base" />`. Selects: `<NativeSelect size="lg" className="w-full">`.

## Icons

`reicon-react` only, for example `import { ArrowRight, Check, Clock, AlertCircle, Printer, Search, Calendar, Tshirt } from "reicon-react"`.
Size with `className="size-4"` / `size-5`, `aria-hidden="true"` when next to text. If `shadcn add` brings another
icon library in, swap its icons for reicon ones and uninstall it. Never draw icons by hand.

## Components (shadcn) and how this app uses them

| Need | Use |
| --- | --- |
| Form field | `Field` (`data-invalid` when wrong) + `FieldLabel` + control + `FieldDescription` (hint) + `FieldError` |
| Text / number / date | `Input` (`type="date"` stays the native date picker, so typing a date by keyboard works) |
| Choice | `NativeSelect` + `NativeSelectOption` (native select: best on phones and for keyboards) |
| Error list | `Alert variant="destructive"` with `role="alert"` |
| Status | `Badge` with the semantic classes above |
| Cost lines | `Table` or a definition list; amounts right-aligned, `tabular-nums` |
| Confirm a delete | `AlertDialog` (Clear Demo Data) |

## Motion

Light and quick: `transition-colors` / `transition-shadow` at 150 to 200ms on hover and focus. A step change in B
may fade in (`animate-in fade-in-0 slide-in-from-bottom-1 duration-200`, from tw-animate-css). Nothing loops,
nothing moves on scroll, and `motion-reduce:animate-none` on anything that animates.

## Copy rules

No em dashes, no exclamation marks, no "isn't just X, it's Y". Headings, buttons and labels in Title Case.
Every price is fictional and labeled as a demo. No testimonials, counts, scarcity, countdowns or delivery promises.
No email, phone or person-name fields. Cut any helper line the interface already makes obvious.

## Accessibility

Visible focus rings (shadcn default, green). Every input has a label. Errors name the field, sit under it, are
listed in the error summary, and focus moves to the first wrong field. Contrast at least 4.5:1 for text.
Check every page at 375, 768 and 1024px wide: no sideways scroll.
