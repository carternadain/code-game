import { useEffect, useRef, useState } from 'react'
import { play, useSound } from '../arcade/sound'
import { checkpointNames } from '../engine/checkpoints'
import type { Lesson, Step } from '../types'
import { Icon } from './Icon'

/** How many hits a step is worth: one per checkpoint in a code challenge, one for anything else. */
const hitsIn = (step: Step) => (step.kind === 'code' ? checkpointNames(step).length : 1)

/** The boss's health. It drops with every step you finish and every checkpoint you pass. */
export function BossBar({ lesson, index, stepDone, checkpointsPassed }: { lesson: Lesson; index: number; stepDone: boolean; checkpointsPassed: number }) {
  const { enabled, toggle } = useSound()
  const total = lesson.steps.reduce((sum, s) => sum + hitsIn(s), 0)
  const now = hitsIn(lesson.steps[index])
  const hits = lesson.steps.slice(0, index).reduce((sum, s) => sum + hitsIn(s), 0) + (stepDone ? now : Math.min(checkpointsPassed, now))
  const [startedAt] = useState(hits)
  const last = useRef(hits)
  useEffect(() => {
    if (hits > last.current) play('hit')
    last.current = hits
  }, [hits])
  const hp = total - hits

  return (
    <div className="boss-bar">
      <span key={hits} className={`boss-face ${hits > startedAt ? 'is-hit' : ''}`}>
        <Icon name="dragon" size={26} />
        {hits > startedAt && (
          <span className="boss-dmg" aria-hidden="true">
            Hit!
          </span>
        )}
      </span>
      <span className="boss-hp" role="meter" aria-label="Boss health" aria-valuemin={0} aria-valuemax={total} aria-valuenow={hp}>
        <span style={{ width: `${(hp / total) * 100}%` }} />
      </span>
      <span className="small tnum">{hp ? `${hp}/${total} HP` : 'Defeated!'}</span>
      <button className="icon-btn" onClick={toggle} aria-label={enabled ? 'Turn sound off' : 'Turn sound on'}>
        <Icon name={enabled ? 'sound' : 'mute'} size={18} />
      </button>
    </div>
  )
}
