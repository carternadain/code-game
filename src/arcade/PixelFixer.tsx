import { useState } from 'react'
import { Icon } from '../components/Icon'
import { GameShell, LevelPicker, Verdict } from './GameShell'
import { BASE, KNOBS, PIXEL_LEVELS, knobScore, levelScore, type Knob } from './pixel'
import { play } from './sound'
import { useArcade } from './useArcade'

export function PixelFixer() {
  const { has, finish } = useArcade()
  const [at, setAt] = useState(() => {
    const open = PIXEL_LEVELS.findIndex((l) => !has(`pixel:${l.id}`))
    return open < 0 ? 0 : open
  })
  return (
    <GameShell title="Pixel Fixer" intro="This card looks wrong. Drag the sliders until it feels right, and watch the score climb.">
      <LevelPicker names={PIXEL_LEVELS.map((l) => l.name)} done={PIXEL_LEVELS.map((l) => has(`pixel:${l.id}`))} at={at} onPick={setAt} />
      <PixelStage
        key={at}
        index={at}
        onDone={() => finish('pixel', 100, [`pixel:${PIXEL_LEVELS[at].id}`], 'Pixel Fixer')}
        onNext={() => setAt((at + 1) % PIXEL_LEVELS.length)}
      />
    </GameShell>
  )
}

function PixelStage({ index, onDone, onNext }: { index: number; onDone: () => void; onNext: () => void }) {
  const level = PIXEL_LEVELS[index]
  const [values, setValues] = useState(level.start)
  const [before, setBefore] = useState(false)
  const [won, setWon] = useState(false)
  const knobs = Object.keys(level.start) as Knob[]
  const v = { ...BASE, ...(before ? level.start : values) }
  const score = levelScore(level, values)

  return (
    <div className="pixel">
      <div className="pixel-stage">
        <div className="mock pixel-card" style={{ padding: v.pad, gap: v.gap }}>
          <b style={{ fontSize: v.title, lineHeight: 1.15 }}>{level.title}</b>
          <p style={{ color: `hsl(228 14% ${v.shade}%)`, lineHeight: v.line / 100 }}>{level.body}</p>
          <span className="mk-btn mk-main" style={{ height: v.button }}>
            {level.button}
          </span>
        </div>
      </div>
      <div className="panel pixel-controls">
        <div className="pixel-score">
          <span className="eyebrow">Looks right</span>
          <span className="meter wide">
            <span style={{ width: `${score}%`, background: score === 100 ? 'var(--ok)' : undefined }} />
          </span>
          <strong className="tnum">{score}%</strong>
        </div>
        {knobs.map((k) => {
          const value = values[k]!
          const goal = level.goal[k]!
          const good = knobScore(k, value, goal) === 1
          return (
            <label key={k} className="knob">
              <span className="knob-head">
                <strong>{KNOBS[k].label}</strong>
                <span className="muted small tnum">
                  {value}
                  {KNOBS[k].unit}
                </span>
              </span>
              <input
                type="range"
                min={KNOBS[k].min}
                max={KNOBS[k].max}
                value={value}
                disabled={won}
                onChange={(e) => {
                  setBefore(false)
                  setValues({ ...values, [k]: Number(e.target.value) })
                }}
              />
              <span className={`small knob-tip ${good ? 'is-good' : ''}`}>{good ? '✓ That works.' : level.tips[k]![value < goal[0] ? 0 : 1]}</span>
            </label>
          )
        })}
        {!won && (
          <div className="toolbar">
            <button className="btn small" aria-pressed={before} onClick={() => setBefore(!before)}>
              <Icon name="eye" size={16} /> {before ? 'Show mine' : 'Show the original'}
            </button>
            <button
              className="btn primary"
              disabled={score < 100}
              onClick={() => {
                setBefore(false)
                setWon(true)
                play('win')
                onDone()
              }}
            >
              Ship it
            </button>
          </div>
        )}
        {won && (
          <Verdict ok title="Much better!" nextLabel={index + 1 < PIXEL_LEVELS.length ? 'Next level' : 'Back to level 1'} onNext={onNext}>
            <p>{level.win}</p>
          </Verdict>
        )}
      </div>
    </div>
  )
}
