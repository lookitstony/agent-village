import { expect, test } from 'claude-code/testing'
import { DAY_MS, due, latestOf, LATEST, newer, updateOf } from './update'
import { listed, served } from './dimension-fixture'

test('a release tag names its version; anything else names none', () => {
  expect(latestOf(JSON.stringify({ tag_name: 'agent-dimensions--v1.3.0', html_url: 'https://github.com/Piped-Creations/agent-dimensions/releases/tag/agent-dimensions--v1.3.0' })))
    .toEqual({ latest: '1.3.0', url: 'https://github.com/Piped-Creations/agent-dimensions/releases/tag/agent-dimensions--v1.3.0' })
  expect(latestOf(JSON.stringify({ version: '1.3.0', url: 'https://github.com/Piped-Creations/agent-dimensions/releases/tag/agent-dimensions--v1.3.0' }))?.latest).toBe('1.3.0')
  // A link anywhere else is not shown.
  expect(latestOf(JSON.stringify({ version: '2.0.0', url: 'https://example.com/x' }))).toEqual({ latest: '2.0.0', url: undefined })
  expect(latestOf('not json')).toBeUndefined()
  expect(latestOf(JSON.stringify({ tag_name: 'nightly' }))).toBeUndefined()
})

test('newer compares each part as a number', () => {
  expect(newer('1.10.0', '1.9.9')).toBe(true)
  expect(newer('1.2.1', '1.2.0')).toBe(true)
  expect(newer('1.2.0', '1.2.0')).toBe(false)
  expect(newer('1.1.9', '1.2.0')).toBe(false)
})

test('GitHub is asked at most once a day, and an update is told only when newer', () => {
  const now = 10 * DAY_MS
  expect(due(undefined, now)).toBe(true)
  expect(due({ at: now - DAY_MS + 1 }, now)).toBe(false)
  expect(due({ at: now - DAY_MS }, now)).toBe(true)
  expect(due({ at: now + DAY_MS }, now)).toBe(true) // a clock set back
  expect(updateOf({ at: now, latest: '1.3.0' }, '1.2.1')?.version).toBe('1.3.0')
  expect(updateOf({ at: now, latest: '1.2.1' }, '1.2.1')).toBeUndefined()
  expect(updateOf({ at: now }, '1.2.1')).toBeUndefined()
})

/** A session whose store and GitHub answer as given; what was fetched is kept. */
function desk(on: Parameters<Extract<Parameters<typeof test>[1], (...args: never[]) => unknown>>[1], answer: string | undefined, store = new Map<string, unknown>()) {
  const fetched: string[] = []
  on('session.start', () => ({ cwd: '/demo' }) as never)
  on('session.surfaces', () => ({ value: ['terminal'] }) as never)
  on('session.info', () => ({ value: { transcriptPath: '' } }) as never)
  on('session.id', () => ({ value: 'own' }) as never)
  on('command.register', () => ({ value: undefined }) as never)
  on('env.get', () => ({ value: undefined }) as never)
  on('store.get', (_, e) => ({ value: store.get((e as { key: string }).key) }) as never)
  on('store.set', (_, e) => { store.set((e as { key: string }).key, (e as { value?: unknown }).value); return { value: undefined } as never })
  on('fs.list', (_, e) => listed(e))
  on('fs.read', (_, e) => String((e as { path?: string }).path).replace(/\\/g, '/').endsWith('.claude-plugin/plugin.json') ? { value: JSON.stringify({ version: '1.2.1' }) } as never : served(e))
  on('http.fetch', (_, e) => {
    fetched.push(String((e as { url?: string }).url))
    return (answer === undefined ? { value: { ok: false, status: 503, headers: {}, text: '' } } : { value: { ok: true, status: 200, headers: {}, text: answer } }) as never
  })
  return { fetched, store }
}

test('/portal updates on asks the site and tells of a newer release; off asks nothing', async ($, on) => {
  const { fetched, store } = desk(on, JSON.stringify({ tag_name: 'agent-dimensions--v1.3.0', html_url: 'https://github.com/Piped-Creations/agent-dimensions/releases/tag/agent-dimensions--v1.3.0' }))
  await $.session.start({ cwd: '/demo', source: 'startup' } as never)
  const said = async (args: string) => ((await $.command.run({ command: 'portal', args } as never)) as { text?: string }).text ?? ''
  expect(await said('updates on')).toContain('1.3.0 is out: claude plugin update agent-dimensions')
  expect(fetched.filter(u => u === LATEST).length).toBe(1)
  expect(store.get('updateCheck')).toMatchObject({ latest: '1.3.0' })
  expect(await said('updates off')).toBe('Update check off: the mod makes no network requests.')
  store.delete('updateCheck')
  await said('updates off')
  expect(fetched.length).toBe(1)
})

test('a failed check is not retried for a day', async ($, on) => {
  const { fetched, store } = desk(on, undefined)
  await $.session.start({ cwd: '/demo', source: 'startup' } as never)
  const said = async (args: string) => ((await $.command.run({ command: 'portal', args } as never)) as { text?: string }).text ?? ''
  expect(await said('updates on')).not.toContain('is out')
  await said('updates on')
  expect(fetched.length).toBe(1)
  expect((store.get('updateCheck') as { latest?: string }).latest).toBeUndefined()
})
