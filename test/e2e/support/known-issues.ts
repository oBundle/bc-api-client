/**
 * Endpoints whose live responses don't match the prepared spec, while a fix in `scripts/spec-patches.ts`
 * is pending. Matching tests still run, but report as TODO instead of failing.
 * Key: `METHOD /path`; value: what is wrong upstream.
 */
export const knownSpecIssues: Record<string, string> = {};
