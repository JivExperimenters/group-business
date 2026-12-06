import { cn } from "cn"

/**
 * The ClubThread Quotes logo: a 3 by 3 grid with seven filled cells tracing a "C", then the wordmark.
 * The mark is decorative; the wordmark text is the name screen readers hear. With markOnly the
 * wordmark stays in the page for screen readers but is visually hidden.
 */
export function Logo({ className, markOnly = false }: { className?: string; markOnly?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg viewBox="0 0 28 28" className="size-7 shrink-0 text-primary" fill="currentColor" aria-hidden="true">
        <rect x="0" y="0" width="8" height="8" />
        <rect x="10" y="0" width="8" height="8" />
        <rect x="20" y="0" width="8" height="8" />
        <rect x="0" y="10" width="8" height="8" />
        <rect x="0" y="20" width="8" height="8" />
        <rect x="10" y="20" width="8" height="8" />
        <rect x="20" y="20" width="8" height="8" />
      </svg>
      <span className={cn("text-lg font-bold tracking-tight text-foreground", markOnly && "sr-only")}>
        ClubThread Quotes
      </span>
    </span>
  )
}
