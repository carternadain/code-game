import { useEffect, useRef, useState } from 'react'
import { Icon } from '../components/Icon'
import { Markdown } from '../components/Markdown'
import { BUGS, type Bug } from './bugs'
import { GameShell, RunBar, RunResult, Verdict } from './GameShell'
import { play } from './sound'
import { shuffle, useArcade } from './useArcade'

const LEVELS = [
  { level: 1, name: 'Easy', desc: 'One clear mistake', seconds: 60 },
  { level: 2, name: 'Medium', desc: "Looks right, isn't", seconds: 75 },
  { level: 3, name: 'Sneaky', desc: 'Works in the demo, hurts later', seconds: 90 },
] as const
const ROUNDS = 5
const TRIES = 2

/** One bug. You get two tries; running out of tries or time shows the answer. */
export function BugRound({
  bug,
  seconds,
  nextLabel,
  onAnswer,
  onNext,
}: {
  bug: Bug
  seconds: number | null
  nextLabel: string
  onAnswer: (found: boolean) => void
  onNext: () => void
}) {
  const [wrong, setWrong] = useState<number[]>([])
  const [outcome, setOutcome] = useState<'found' | 'missed' | 'time' | null>(null)
  const [left, setLeft] = useState(seconds ?? 0)
  const settled = useRef(false)

  const settle = (result: 'found' | 'missed' | 'time') => {
    if (settled.current) return
    settled.current = true
    setOutcome(result)
    play(result === 'found' ? 'right' : 'wrong')
    onAnswer(result === 'found')
  }
  const settleRef = useRef(settle)
  useEffect(() => {
    settleRef.current = settle
  })

  useEffect(() => {
    if (seconds == null || outcome) return
    let remaining = seconds
    const id = setInterval(() => {
      if (document.hidden) return
      remaining -= 1
      setLeft(remaining)
      if (remaining <= 0) {
        clearInterval(id)
        settleRef.current('time')
      }
    }, 1000)
    return () => clearInterval(id)
  }, [seconds, outcome])

  function pick(line: number) {
    if (outcome || wrong.includes(line)) return
    if (bug.lines.includes(line)) return settle('found')
    const next = [...wrong, line]
    setWrong(next)
    if (next.length >= TRIES) settle('missed')
    else play('wrong')
  }

  return (
    <div className="round">
      <div className="bug-ask">
        <p className="eyebrow">You asked the AI for</p>
        <Markdown text={bug.ask} />
      </div>
      {seconds != null && (
        <div className="timer">
          <Icon name="clock" size={16} />
          <span className="meter wide">
            <span className={left <= 10 ? 'is-low' : undefined} style={{ width: `${(left / seconds) * 100}%` }} />
          </span>
          <span className="small tnum">{left}s</span>
        </div>
      )}
      <p className="small muted">{outcome ? 'The bad line is marked below.' : 'Tap the line that breaks it.'}</p>
      <div className="bug-code">
        {bug.code.split('\n').map((text, i) => {
          const line = i + 1
          const state = outcome && line === bug.lines[0] ? 'is-bug' : wrong.includes(line) ? 'is-miss' : ''
          return (
            <button key={line} className={state} disabled={!!outcome || wrong.includes(line) || !text.trim()} onClick={() => pick(line)}>
              <span className="bug-num" aria-hidden="true">
                {line}
              </span>
              <code>{text || ' '}</code>
            </button>
          )
        })}
      </div>
      {!outcome && wrong.length > 0 && (
        <p className="callout warn" role="status">
          Not that line. One try left. Reread what you asked for, then follow the code with a real example.
        </p>
      )}
      {outcome && (
        <Verdict
          ok={outcome === 'found'}
          title={{ found: 'Caught it!', missed: 'It got past you this time.', time: "Time's up. Here it is." }[outcome]}
          nextLabel={nextLabel}
          onNext={onNext}
        >
          <Markdown text={bug.why} />
          <p className="small muted">The fix for line {bug.lines[0]}:</p>
          <pre className="md-pre">
            <code>{bug.fix.trim()}</code>
          </pre>
        </Verdict>
      )}
    </div>
  )
}

export function BugHunt() {
  const { has, finish } = useArcade()
  const [timed, setTimed] = useState(true)
  const [run, setRun] = useState<{ level: 1 | 2 | 3; bugs: Bug[] } | null>(null)
  const [index, setIndex] = useState(0)
  const [results, setResults] = useState<(boolean | null)[]>([])

  function start(level: 1 | 2 | 3) {
    const pool = shuffle(BUGS.filter((b) => b.level === level))
    // Bugs you haven't caught yet come up first.
    pool.sort((a, b) => Number(has(`bug:${a.id}`)) - Number(has(`bug:${b.id}`)))
    setRun({ level, bugs: pool.slice(0, ROUNDS) })
    setResults(Array(ROUNDS).fill(null))
    setIndex(0)
  }

  function next() {
    if (!run) return
    if (index + 1 === ROUNDS) {
      const caught = run.bugs.filter((_, i) => results[i]).map((b) => `bug:${b.id}`)
      finish('bugs', caught.length, caught, 'Bug Hunt')
      if (caught.length >= 4) play('win')
    }
    setIndex(index + 1)
  }

  const score = results.filter(Boolean).length
  return (
    <GameShell title="Bug Hunt" intro="An AI wrote this code. It looks fine, but one line is wrong. Find it before it ships.">
      {!run && (
        <>
          <div className="level-grid">
            {LEVELS.map((l) => {
              const pool = BUGS.filter((b) => b.level === l.level)
              return (
                <button key={l.level} className="level-card" onClick={() => start(l.level)}>
                  <strong>{l.name}</strong>
                  <span>{l.desc}</span>
                  <span className="muted small tnum">
                    {pool.filter((b) => has(`bug:${b.id}`)).length} of {pool.length} caught
                    {timed && ` · ${l.seconds}s each`}
                  </span>
                </button>
              )
            })}
          </div>
          <label className="check-row">
            <input type="checkbox" checked={timed} onChange={(e) => setTimed(e.target.checked)} />
            Play with a timer
          </label>
        </>
      )}
      {run && index < ROUNDS && (
        <>
          <RunBar index={index} results={results} />
          <BugRound
            key={run.bugs[index].id}
            bug={run.bugs[index]}
            seconds={timed ? LEVELS[run.level - 1].seconds : null}
            nextLabel={index + 1 === ROUNDS ? 'See my score' : 'Next bug'}
            onAnswer={(ok) => setResults((r) => r.map((x, i) => (i === index ? ok : x)))}
            onNext={next}
          />
        </>
      )}
      {run && index >= ROUNDS && (
        <RunResult
          score={score}
          total={ROUNDS}
          note={score >= 4 ? 'Sharp eyes. That is what reviewing AI code well looks like.' : 'The ones you missed will come up first next time.'}
        >
          <button className="btn" onClick={() => setRun(null)}>
            Pick a level
          </button>
          <button className="btn primary" onClick={() => start(run.level)}>
            Play again
          </button>
        </RunResult>
      )}
    </GameShell>
  )
}
