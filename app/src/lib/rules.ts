// quote.js is built. runRules turns any error thrown by a rules call into a problem
// message the page shows.

export type RulesResult<T> = { ok: true; value: T } | { ok: false; problem: string }

/** const result = runRules(() => estimate(input, new Date())); if (!result.ok) show result.problem */
export function runRules<T>(fn: () => T): RulesResult<T> {
  try {
    return { ok: true, value: fn() }
  } catch (error) {
    return { ok: false, problem: error instanceof Error ? error.message : String(error) }
  }
}
