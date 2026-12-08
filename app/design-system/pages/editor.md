# Shirt editor: page overrides

These rules override `../MASTER.md` on `editor.html` only.

- **The save popup is the one place with spring motion.** It uses `motion/react`: the design card rises and settles
  (spring, no bounce), two cards fan out behind it (small bounce), and the shirt count ticks up. Under reduced
  motion nothing moves except the dialog's own fade.
- **Placement is a 3×3 grid** of anchors on the print area. The current anchor's dot is the accent green. Size
  changes only with the corner handle on the shirt.
- **Panel order: Shirt Color, Logo, Placement, Text, Ink Colors** The price and Save Design live in their own card under the
  shirt; on desktop the shirt and that card stick together while the panel scrolls. On phones the card comes after
  the tools.
- **One confetti burst on save** (canvas-confetti in a web worker, fades out in about 1.3s, skipped under reduced
  motion).
- **New text goes under the logo** when the side already has one, in white on dark shirts and black on light ones.
