import { useState } from 'react'
import { Icon } from '../components/Icon'
import { Quiz } from '../components/Steps'
import { ALL_LESSONS } from '../content'
import { useGame } from '../game/GameContext'
import { scheduleReview, today, touchStreak, type Progress } from '../game/progress'
import type { QuizStep } from '../types'
import { BUGS, type Bug } from './bugs'
import { BugRound } from './BugHunt'
import { DuelRound } from './DesignDuel'
import { DUELS, type Duel } from './duels'
import { GameShell, RunBar } from './GameShell'
import { play } from './sound'
import { seeded, shuffle, useArcade } from './useArcade'

type Round = { kind: 'bug'; bug: Bug } | { kind: 'duel'; duel: Duel; flip: boolean } | { kind: 'quiz'; id: string; from: string; quiz: QuizStep }

/** Same quest all day. Quiz questions only come from lessons you've finished. */
function buildQuest(p: Progress): Round[] {
  const random = seeded(today())
  const done = ALL_LESSONS.filter((x) => p.completed[x.lesson.id])
  const hardest = done.length < 15 ? 1 : done.length < 50 ? 2 : 3
  const bug = shuffle(
    BUGS.filter((b) => b.level <= hardest),
    random,
  )[0]
  const duels = shuffle(DUELS, random).map((duel): Round => ({ kind: 'duel', duel, flip: random() < 0.5 }))
  const quizzes = shuffle(
    done.flatMap(({ lesson }) =>
      lesson.steps.flatMap((s, i): Round[] => (s.kind === 'quiz' ? [{ kind: 'quiz', id: `${lesson.id}#${i}`, from: lesson.title, quiz: s }] : [])),
    ),
    random,
  )
  return [duels[0], { kind: 'bug', bug }, quizzes[0] ?? duels[1]]
}

export function DailyQuest() {
  const { p, update, breakCombo } = useGame()
  const { arcade, finish } = useArcade()
  const [rounds] = useState(() => buildQuest(p))
  const [index, setIndex] = useState(0)
  const [results, setResults] = useState<(boolean | null)[]>(() => rounds.map(() => null))
  const opened = arcade.daily?.day === today() ? arcade.daily : null
  const round = rounds[index]
  const nextLabel = index + 1 === rounds.length ? 'Go to the chest' : 'Next'
  const answer = (ok: boolean) => setResults((r) => r.map((x, i) => (i === index ? ok : x)))
  const next = () => setIndex(index + 1)

  function openChest() {
    if (opened) return
    const right = rounds.filter((_, i) => results[i])
    const cleared = right.flatMap((r) => (r.kind === 'bug' ? [`bug:${r.bug.id}`] : r.kind === 'duel' ? [`duel:${r.duel.id}`] : []))
    const gems = 10 + Math.min(touchStreak(p).streak, 10) * 2
    finish('daily', right.length, cleared, 'Daily Quest')
    update((prev) => ({ ...prev, gems: prev.gems + gems, arcade: { ...prev.arcade, daily: { day: today(), score: right.length, gems } } }))
    play('win')
  }

  return (
    <GameShell title="Daily Quest" intro="Three quick rounds, about three minutes. Finish them to open today's chest.">
      {opened || !round ? (
        <section className="panel run-result" aria-live="polite">
          <span className={`chest ${opened ? 'is-open' : ''}`}>
            <Icon name="chest" size={72} />
          </span>
          {opened ? (
            <>
              <h2>+{opened.gems} gems</h2>
              <p className="muted measure">
                You got {opened.score} of 3 right today. A new quest arrives tomorrow, and the chest gets bigger as your streak grows.
              </p>
              <div className="toolbar center">
                <a className="btn" href="#/play">
                  Play another game
                </a>
                <a className="btn primary" href="#/">
                  Back home
                </a>
              </div>
            </>
          ) : (
            <>
              <h2>Quest done!</h2>
              <button className="btn primary big" onClick={openChest} autoFocus>
                Open the chest
              </button>
            </>
          )}
        </section>
      ) : (
        <>
          <RunBar index={index} results={results} />
          {round.kind === 'bug' && <BugRound key={index} bug={round.bug} seconds={null} nextLabel={nextLabel} onAnswer={answer} onNext={next} />}
          {round.kind === 'duel' && <DuelRound key={index} duel={round.duel} flip={round.flip} nextLabel={nextLabel} onAnswer={answer} onNext={next} />}
          {round.kind === 'quiz' && (
            <div className="round" key={index}>
              <p className="muted small">From "{round.from}"</p>
              <Quiz
                step={round.quiz}
                onAnswer={(firstTry) => {
                  answer(firstTry)
                  play('right')
                  if (firstTry) return
                  breakCombo()
                  update((prev) => scheduleReview(prev, round.id, false))
                }}
              />
              {results[index] != null && (
                <button className="btn primary" onClick={next}>
                  {nextLabel} <Icon name="arrowRight" size={16} />
                </button>
              )}
            </div>
          )}
        </>
      )}
    </GameShell>
  )
}
