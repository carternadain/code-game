import { useEffect, useRef, useState } from 'react'
import { Icon } from '../components/Icon'
import { GameShell, LevelPicker, Verdict } from './GameShell'
import { play } from './sound'
import { CAPACITY, MISSIONS, PARTS, costOf, emptyBuild, simulate, type Build, type Mission, type SimResult } from './system'
import { useArcade } from './useArcade'

const RUN_MS = 2600

export function SystemBuilder() {
  const { has, finish } = useArcade()
  const [at, setAt] = useState(() => {
    const open = MISSIONS.findIndex((m) => !has(`system:${m.id}`))
    return open < 0 ? 0 : open
  })
  return (
    <GameShell title="System Builder" intro="Build the machine behind an app, send it real traffic, and see what breaks.">
      <LevelPicker names={MISSIONS.map((m) => m.title)} done={MISSIONS.map((m) => has(`system:${m.id}`))} at={at} onPick={setAt} />
      <MissionStage
        key={at}
        index={at}
        onWin={() => finish('system', at + 1, [`system:${MISSIONS[at].id}`], 'System Builder')}
        onNext={() => setAt((at + 1) % MISSIONS.length)}
      />
    </GameShell>
  )
}

type Phase = 'build' | 'running' | 'crashed' | 'won' | 'lost'

function MissionStage({ index, onWin, onNext }: { index: number; onWin: () => void; onNext: () => void }) {
  const mission = MISSIONS[index]
  const [build, setBuild] = useState<Build>(emptyBuild)
  const [phase, setPhase] = useState<Phase>('build')
  const [sim, setSim] = useState<SimResult | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])

  const spent = costOf(build)
  const busy = phase === 'running' || phase === 'crashed'

  function change(id: keyof Build, by: number) {
    setBuild({ ...build, [id]: build[id] + by })
    setPhase('build')
    setSim(null)
  }

  function send() {
    const end = (r: SimResult) => {
      const won = r.problems.length === 0
      setPhase(won ? 'won' : 'lost')
      play(won ? 'win' : 'wrong')
      if (won) onWin()
    }
    const first = simulate(mission, build)
    setSim(first)
    setPhase('running')
    timer.current = setTimeout(() => {
      if (!mission.crash || first.problems.length) return end(first)
      const after = simulate(mission, build, true)
      setSim(after)
      setPhase('crashed')
      play('hit')
      timer.current = setTimeout(() => end(after), RUN_MS)
    }, RUN_MS)
  }

  return (
    <div className="system">
      <section className="panel" aria-label="Mission">
        <p className="eyebrow">Mission {index + 1}</p>
        <h2>{mission.title}</h2>
        <p>{mission.story}</p>
        <div className="row-meta">
          <span className="tnum">{mission.rps} requests a second</span>
          <span className="tnum">{Math.round(mission.reads * 100)}% just looking (reads)</span>
          <span className="tnum">{Math.round((1 - mission.reads) * 100)}% saving (writes)</span>
        </div>
        <div className="budget">
          <strong className="tnum">
            {mission.budget - spent} of {mission.budget} coins left
          </strong>
          <span className="meter wide">
            <span style={{ width: `${((mission.budget - spent) / mission.budget) * 100}%` }} />
          </span>
        </div>
        <ul className="parts">
          {PARTS.map((part) => (
            <li key={part.id}>
              <span className="part-text">
                <strong>
                  {part.name} <span className="muted small tnum">{part.cost === 1 ? '1 coin' : `${part.cost} coins`}</span>
                </strong>
                <span className="muted small">{part.does}</span>
              </span>
              <span className="stepper">
                <button onClick={() => change(part.id, -1)} disabled={busy || !build[part.id]} aria-label={`Remove ${part.name}`}>
                  −
                </button>
                <span className="tnum" aria-label={`${build[part.id]} placed`}>
                  {build[part.id]}
                </span>
                <button
                  onClick={() => change(part.id, 1)}
                  disabled={busy || build[part.id] >= part.max || spent + part.cost > mission.budget}
                  aria-label={`Add ${part.name}`}
                >
                  +
                </button>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="panel board-panel" aria-label="Your system">
        <Board mission={mission} build={build} phase={phase} sim={sim} />
        {phase === 'crashed' && (
          <p className="callout warn" role="status">
            Server 1 just died!
          </p>
        )}
        {(phase === 'build' || busy) && (
          <button className="btn primary big" onClick={send} disabled={busy || spent === 0}>
            <Icon name="play" size={16} /> {busy ? 'Sending traffic…' : 'Send traffic'}
          </button>
        )}
        {phase === 'won' && (
          <Verdict ok title="It held!" nextLabel={index + 1 < MISSIONS.length ? 'Next mission' : 'Back to mission 1'} onNext={onNext}>
            <p>{mission.lesson}</p>
          </Verdict>
        )}
        {phase === 'lost' && sim && (
          <div className="callout warn verdict" role="status">
            <strong>It broke. That's how you learn this.</strong>
            <ul>
              {sim.problems.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <p>Change your design and send the traffic again.</p>
          </div>
        )}
      </section>
    </div>
  )
}

function Board({ mission, build, phase, sim }: { mission: Mission; build: Build; phase: Phase; sim: SimResult | null }) {
  const flowing = phase === 'running' || phase === 'crashed'
  const died = !!mission.crash && (phase === 'crashed' || phase === 'won' || (phase === 'lost' && !!sim && sim.servers[0] === 0))
  if (costOf(build) === 0) {
    return (
      <div className="board is-empty">
        <Icon name="hammer" size={36} className="hero-icon" />
        <strong>Nothing built yet</strong>
        <span className="muted small">Press + to add your first part.</span>
      </div>
    )
  }
  const pipe = <Pipe flowing={flowing} />
  return (
    <div className="board">
      <div className="tier">
        <Box name="Visitors" note={`${mission.rps} a second`} />
      </div>
      {build.lb > 0 && (
        <>
          {pipe}
          <div className="tier">
            <Box name="Load balancer" note="shares visitors out" />
          </div>
        </>
      )}
      {build.server > 0 && (
        <>
          {pipe}
          <div className="tier">
            {Array.from({ length: build.server }, (_, i) => (
              <Box key={i} name={`Server ${i + 1}`} load={sim?.servers[i]} dead={died && i === 0} />
            ))}
          </div>
        </>
      )}
      {(build.cache > 0 || build.queue > 0) && (
        <>
          {pipe}
          <div className="tier">
            {build.cache > 0 && (
              <Box
                name="Cache"
                note={
                  !sim
                    ? 'remembers answers'
                    : mission.cacheable
                      ? `answers ${Math.round(mission.cacheable * 100)}% of reads`
                      : 'nothing repeats, so it can’t help'
                }
              />
            )}
            {build.queue > 0 && <Box name="Queue" note="writes wait their turn" />}
          </div>
        </>
      )}
      {(build.db > 0 || build.replica > 0) && (
        <>
          {pipe}
          <div className="tier">
            {build.db > 0 && <Box name="Database" load={sim?.db} />}
            {Array.from({ length: build.replica }, (_, i) => (
              <Box key={i} name={`Read copy ${i + 1}`} load={sim?.replicas[i]} />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

function Pipe({ flowing }: { flowing: boolean }) {
  return (
    <div className={`pipe ${flowing ? 'is-flowing' : ''}`} aria-hidden="true">
      {[0, 1, 2, 3].map((i) => (
        <i key={i} style={{ animationDelay: `${i * 0.18}s` }} />
      ))}
    </div>
  )
}

function Box({ name, note, load, dead }: { name: string; note?: string; load?: number; dead?: boolean }) {
  const pct = load == null ? 0 : Math.round((load / CAPACITY) * 100)
  const over = pct > 100 && !dead
  return (
    <div className={`box ${over ? 'is-over' : ''} ${dead ? 'is-dead' : ''}`}>
      <strong>{name}</strong>
      {note ? (
        <span className="small muted">{note}</span>
      ) : (
        <>
          <span className="meter">
            <span style={{ width: `${Math.min(100, pct)}%` }} />
          </span>
          <span className="small tnum">{dead ? 'Crashed' : load == null ? 'ready' : over ? `${pct}% · overloaded` : `${pct}% busy`}</span>
        </>
      )}
    </div>
  )
}
