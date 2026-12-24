import { Icon, type IconName } from '../components/Icon'
import { today } from '../game/progress'
import { BUGS } from './bugs'
import { BugHunt } from './BugHunt'
import { DailyQuest } from './DailyQuest'
import { DesignDuel } from './DesignDuel'
import { DUELS } from './duels'
import { SoundToggle } from './GameShell'
import { PIXEL_LEVELS } from './pixel'
import { PixelFixer } from './PixelFixer'
import { MISSIONS } from './system'
import { SystemBuilder } from './SystemBuilder'
import { useArcade } from './useArcade'

const GAMES: { id: string; prefix: string; icon: IconName; name: string; blurb: string; trains: string; total: number; unit: string }[] = [
  {
    id: 'bugs',
    prefix: 'bug:',
    icon: 'bug',
    name: 'Bug Hunt',
    blurb: 'An AI wrote the code. One line is wrong. Find it before time runs out.',
    trains: 'Checking AI code',
    total: BUGS.length,
    unit: 'bugs caught',
  },
  {
    id: 'duel',
    prefix: 'duel:',
    icon: 'eye',
    name: 'Design Duel',
    blurb: 'Two versions of the same screen. Pick the better one, then see why.',
    trains: 'An eye for design',
    total: DUELS.length,
    unit: 'duels won',
  },
  {
    id: 'pixel',
    prefix: 'pixel:',
    icon: 'sliders',
    name: 'Pixel Fixer',
    blurb: 'Drag sliders to rescue an ugly card and watch the score climb.',
    trains: 'Spacing, size and color',
    total: PIXEL_LEVELS.length,
    unit: 'cards fixed',
  },
  {
    id: 'system',
    prefix: 'system:',
    icon: 'server',
    name: 'System Builder',
    blurb: 'Place servers and databases, send traffic, and keep it all standing.',
    trains: 'System design',
    total: MISSIONS.length,
    unit: 'missions won',
  },
]

export function Arcade({ game }: { game?: string }) {
  const { arcade } = useArcade()
  if (game === 'bugs') return <BugHunt />
  if (game === 'duel') return <DesignDuel />
  if (game === 'pixel') return <PixelFixer />
  if (game === 'system') return <SystemBuilder />
  if (game === 'daily') return <DailyQuest />

  const dailyDone = arcade.daily?.day === today()
  return (
    <div className="page">
      <div className="game-top">
        <div className="page-head">
          <h1>Play</h1>
          <p className="muted measure">Short games that train the skills AI can't do for you. Every run counts toward your streak.</p>
        </div>
        <SoundToggle />
      </div>
      <a className="panel daily-card" href="#/play/daily">
        <Icon name="chest" size={40} className="hero-icon" />
        <span>
          <h2>Daily Quest</h2>
          <span className="muted">{dailyDone ? "Done for today. Tomorrow's chest is waiting." : 'Three quick rounds, three minutes, one chest.'}</span>
        </span>
        <span className={`btn ${dailyDone ? '' : 'primary'}`}>{dailyDone ? 'See chest' : 'Start'}</span>
      </a>
      <div className="game-grid">
        {GAMES.map((g) => {
          const n = arcade.cleared.filter((id) => id.startsWith(g.prefix)).length
          return (
            <a key={g.id} className="course-card" href={`#/play/${g.id}`}>
              <div className="course-top">
                <span className="game-icon">
                  <Icon name={g.icon} size={26} />
                </span>
                <span className="when">{g.trains}</span>
              </div>
              <h3>{g.name}</h3>
              <p className="course-blurb">{g.blurb}</p>
              <div className="course-foot">
                <span className="meter wide">
                  <span style={{ width: `${(n / g.total) * 100}%` }} />
                </span>
                <span className="small tnum">
                  {n}/{g.total} {g.unit}
                </span>
              </div>
            </a>
          )
        })}
      </div>
    </div>
  )
}
