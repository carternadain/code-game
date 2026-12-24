import type { ReactNode } from 'react'
import { Icon } from '../components/Icon'
import { useSound } from './sound'

export function SoundToggle() {
  const { enabled, toggle } = useSound()
  return (
    <button className="btn ghost small" onClick={toggle} aria-pressed={enabled}>
      <Icon name={enabled ? 'sound' : 'mute'} size={16} /> Sound {enabled ? 'on' : 'off'}
    </button>
  )
}

export function GameShell({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <div className="page game">
      <div className="game-top">
        <a className="back-link" href="#/play">
          <Icon name="arrowLeft" size={16} /> All games
        </a>
        <SoundToggle />
      </div>
      <div className="page-head">
        <h1>{title}</h1>
        <p className="muted measure">{intro}</p>
      </div>
      {children}
    </div>
  )
}

export function RunBar({ index, results }: { index: number; results: (boolean | null)[] }) {
  return (
    <div className="run-bar" role="img" aria-label={`Round ${index + 1} of ${results.length}, ${results.filter(Boolean).length} right so far`}>
      {results.map((r, i) => (
        <span key={i} className={`run-dot ${r === true ? 'is-right' : r === false ? 'is-wrong' : ''} ${i === index ? 'is-now' : ''}`}>
          {r === true && <Icon name="check" size={14} />}
          {r === false && <Icon name="x" size={14} />}
        </span>
      ))}
      <span className="muted small tnum">
        Round {index + 1} of {results.length}
      </span>
    </div>
  )
}

export function RunResult({ score, total, note, children }: { score: number; total: number; note: string; children: ReactNode }) {
  return (
    <section className="panel run-result" aria-live="polite">
      <Icon name="trophy" size={48} className="hero-icon" />
      <h2 className="tnum">
        {score} of {total}
      </h2>
      <p className="muted measure">{note}</p>
      <div className="toolbar center">{children}</div>
    </section>
  )
}

/** The explanation shown after a round, with the button that moves on. */
export function Verdict({
  ok,
  title,
  children,
  nextLabel,
  onNext,
}: {
  ok: boolean
  title: string
  children: ReactNode
  nextLabel: string
  onNext: () => void
}) {
  return (
    <div className={`callout ${ok ? 'ok' : 'warn'} verdict`} role="status">
      <strong>{title}</strong>
      {children}
      <button className="btn primary" onClick={onNext} autoFocus>
        {nextLabel} <Icon name="arrowRight" size={16} />
      </button>
    </div>
  )
}

export function LevelPicker({ names, done, at, onPick }: { names: string[]; done: boolean[]; at: number; onPick: (i: number) => void }) {
  return (
    <div className="level-picker" role="group" aria-label="Levels">
      {names.map((name, i) => (
        <button key={name} className={i === at ? 'active' : undefined} aria-pressed={i === at} onClick={() => onPick(i)}>
          {done[i] ? <Icon name="check" size={14} /> : <span className="tnum">{i + 1}</span>} <span className="level-name">{name}</span>
        </button>
      ))}
    </div>
  )
}
