import type { CodeStep } from '../types'

/** Checkpoint names, read from the tests before anything runs (so the list shows up front). */
export function checkpointNames(step: CodeStep): string[] {
  if (step.lang === 'sql') {
    return ['returns the right columns', /order\s+by/i.test(step.solution) ? 'returns the right rows in the right order' : 'returns the right rows']
  }
  if (step.lang === 'python') {
    const names = [...step.tests.matchAll(/^# test:\s*(.+)$/gm)].map((m) => m[1].trim())
    return names.length ? names : ['checks pass']
  }
  return [...step.tests.matchAll(/\btest\(\s*(['"`])((?:\\.|(?!\1).)*)\1/g)].map((m) => m[2].replace(/\\(.)/g, '$1'))
}

/**
 * Splits Python tests on `# test: name` lines so each check gets its own ✔/✘.
 * Lines before the first one are shared setup (like `r = summarize(LOGS)`), so every check gets them.
 */
export function splitPythonTests(tests: string): [string, string][] {
  if (!tests.trim()) return []
  if (!tests.includes('# test:')) return [['checks pass', tests]]
  const [setup, ...checks] = tests.split(/^# test:/m)
  return checks.map((c) => {
    const nl = c.indexOf('\n')
    return [c.slice(0, nl).trim(), setup + c.slice(nl + 1)]
  })
}
