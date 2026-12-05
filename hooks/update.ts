// Is there a newer Agent Dimensions? Asked of the mod's own site at most once a day, by whichever session asks first; the answer is
// kept in the shared store for the rest. Nothing is sent but the request itself.

/** Published with each release: `{ "version": "1.2.2", "url": "<the release's page>" }`. */
export const LATEST = 'https://agentdimensions.com/latest.json'
export const DAY_MS = 24 * 60 * 60 * 1000

/** What the last check found, kept in the store as `updateCheck`. */
export type Checked = { at: number; latest?: string; url?: string }

/** The latest version and its page: as latest.json names them, or as a release's tag does ("agent-dimensions--v1.2.0" is 1.2.0). */
export function latestOf(text: string): { latest: string; url?: string } | undefined {
  let json: { version?: unknown; url?: unknown; tag_name?: unknown; html_url?: unknown }
  try { json = JSON.parse(text) } catch { return undefined }
  const m = /v?(\d+\.\d+\.\d+)$/.exec(String(json?.version ?? json?.tag_name ?? ''))
  if (!m?.[1]) return undefined
  const link = json.url ?? json.html_url
  // Only a link to the mod's own releases is shown.
  const url = typeof link === 'string' && link.startsWith('https://github.com/Piped-Creations/agent-dimensions/') ? link : undefined
  return { latest: m[1], url }
}

/** Whether version `a` is newer than `b` (both as 1.2.3). */
export function newer(a: string, b: string): boolean {
  const pa = a.split('.').map(Number)
  const pb = b.split('.').map(Number)
  for (let i = 0; i < 3; i++) {
    const d = (pa[i] ?? 0) - (pb[i] ?? 0)
    if (d !== 0) return d > 0
  }
  return false
}

/** Whether to ask GitHub again: never asked, or not for a day. */
export function due(last: Checked | undefined, now: number): boolean {
  return !last || !(last.at <= now) || now - last.at >= DAY_MS
}

/** The update to tell of, if the last check found a version newer than this one. */
export function updateOf(last: Checked | undefined, mine: string | undefined): { version: string; url: string } | undefined {
  if (!mine || !last?.latest || !newer(last.latest, mine)) return undefined
  return { version: last.latest, url: last.url ?? 'https://github.com/Piped-Creations/agent-dimensions/releases' }
}
