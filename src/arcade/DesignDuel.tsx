import { useState } from 'react'
import { Icon } from '../components/Icon'
import { DUELS, type Duel } from './duels'
import { GameShell, RunBar, RunResult, Verdict } from './GameShell'
import { play } from './sound'
import { shuffle, useArcade } from './useArcade'

const ROUNDS = 6

export function DuelRound({
  duel,
  flip,
  nextLabel,
  onAnswer,
  onNext,
}: {
  duel: Duel
  /** Put the better screen on the right. */
  flip: boolean
  nextLabel: string
  onAnswer: (right: boolean) => void
  onNext: () => void
}) {
  const [picked, setPicked] = useState<'good' | 'bad' | null>(null)
  const sides = flip ? (['bad', 'good'] as const) : (['good', 'bad'] as const)

  function pick(side: 'good' | 'bad') {
    if (picked) return
    setPicked(side)
    play(side === 'good' ? 'right' : 'wrong')
    onAnswer(side === 'good')
  }

  return (
    <div className="round">
      <h2>{duel.ask}</h2>
      <div className={`duel ${picked ? 'is-shown' : ''}`}>
        {sides.map((side, i) => (
          <div key={side} className={`duel-side ${picked ? `is-${side}` : ''}`}>
            <div className="mock" aria-hidden="true">
              {duel[side]}
            </div>
            {picked ? (
              <p className="duel-tag">
                <Icon name={side === 'good' ? 'check' : 'x'} size={16} /> {side === 'good' ? 'Better' : 'Weaker'}
                {picked === side && ' (your pick)'}
              </p>
            ) : (
              <button className="btn duel-pick" onClick={() => pick(side)} aria-label={`Pick ${'AB'[i]}: ${side === 'good' ? duel.goodAlt : duel.badAlt}`}>
                Pick {'AB'[i]}
              </button>
            )}
          </div>
        ))}
      </div>
      {picked && (
        <Verdict ok={picked === 'good'} title={duel.rule} nextLabel={nextLabel} onNext={onNext}>
          <p>{duel.why}</p>
        </Verdict>
      )}
    </div>
  )
}

export function DesignDuel() {
  const { has, finish } = useArcade()
  const deal = () =>
    shuffle(DUELS)
      .sort((a, b) => Number(has(`duel:${a.id}`)) - Number(has(`duel:${b.id}`)))
      .slice(0, ROUNDS)
      .map((duel) => ({ duel, flip: Math.random() < 0.5 }))
  const [rounds, setRounds] = useState(deal)
  const [index, setIndex] = useState(0)
  const [results, setResults] = useState<(boolean | null)[]>(() => Array(ROUNDS).fill(null))
  const score = results.filter(Boolean).length

  function next() {
    if (index + 1 === ROUNDS) {
      const won = rounds.filter((_, i) => results[i]).map((r) => `duel:${r.duel.id}`)
      finish('duel', won.length, won, 'Design Duel')
      if (won.length >= 5) play('win')
    }
    setIndex(index + 1)
  }

  return (
    <GameShell title="Design Duel" intro="Two versions of the same screen. Trust your eye, pick the better one, then see why it works.">
      {index < ROUNDS ? (
        <>
          <RunBar index={index} results={results} />
          <DuelRound
            key={rounds[index].duel.id}
            {...rounds[index]}
            nextLabel={index + 1 === ROUNDS ? 'See my score' : 'Next duel'}
            onAnswer={(ok) => setResults((r) => r.map((x, i) => (i === index ? ok : x)))}
            onNext={next}
          />
        </>
      ) : (
        <RunResult
          score={score}
          total={ROUNDS}
          note={score >= 5 ? 'You have a good eye. Now you know the reasons too.' : 'Every miss is a rule you will notice from now on.'}
        >
          <a className="btn" href="#/play">
            All games
          </a>
          <button
            className="btn primary"
            onClick={() => {
              setRounds(deal())
              setResults(Array(ROUNDS).fill(null))
              setIndex(0)
            }}
          >
            Play again
          </button>
        </RunResult>
      )}
    </GameShell>
  )
}
