# Version B: page overrides

These rules override `../MASTER.md` on `b.html` only.

- **Step 1 shows no Event Date label.** The step heading already asks "When Is Your Event?", so the label is
  screen-reader only. The date picker button reads "Pick a Date" until a date is chosen.
- **Rush is told at the end.** On step 1 a date 7 or more days away shows nothing at all, never "Rush"
  or the 15% charge. Only a too-soon date gets a note: the red Too Soon row, with the date box turned red
  and no second copy of the message. Step 3 shows the real timing (Standard or Rush) and the Rush line in
  the estimate, before the visitor saves.
- **One error, no list.** The "Check These Fields" list appears only when two or more fields fail.
- **Club name is the last field on step 2.** Its label is screen-reader only and the box shows the
  placeholder "Club Name". Errors on step 2 are listed and focused in the order the fields appear.
- **"Step 1 of 3" is screen-reader only.** The stepper above the heading already shows the steps.

Shared with Version A (so both stay comparable): the date picker, the estimate card without the grey
"why" lines and the "No hidden fees" footer, the request cards, and the hero's flickering grid.
