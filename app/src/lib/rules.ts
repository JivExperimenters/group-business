// Every call into quote.js goes through runRules. quote.js may still be a stub that throws, and a
// throw must become a message on the page, never a blank screen.

export type RulesResult<T> = { ok: true; value: T } | { ok: false; problem: string }

/** const result = runRules(() => estimate(input, new Date())); if (!result.ok) show result.problem */
export function runRules<T>(fn: () => T): RulesResult<T> {
  try {
    return { ok: true, value: fn() }
  } catch (error) {
    return { ok: false, problem: error instanceof Error ? error.message : String(error) }
  }
}
