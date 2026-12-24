import { REALMS } from '../content'
import { useGame } from '../game/GameContext'
import { RealmTile } from './RealmTile'

/** The 9-month plan at ~25 min/day. Months 1–3 = "fast track" if you go hard; 9 = comfortable pace. */
const PHASES = [
  {
    months: 'Month 1',
    title: 'Foundations: think like the computer',
    realms: ['start', 'js', 'cs', 'git', 'aicode', 'term'],
    goal: 'Write small JS functions from a blank file with no AI. Give an AI a clear spec, and catch its mistakes with examples.',
    project: 'Guild Tracker part 1 (plain JS), plus a command-line quiz game in Node.',
  },
  {
    months: 'Month 2',
    title: 'Types, the event loop & talking to servers',
    realms: ['think', 'cs', 'ts', 'web'],
    goal: 'Read and fix TypeScript compile errors yourself. Predict the output of async code. Call an API with fetch and handle errors.',
    project: 'Guild Tracker parts 2–4: pure functions, TypeScript types, then load and save over HTTP.',
  },
  {
    months: 'Month 3',
    title: 'React, UI/UX & debugging',
    realms: ['react', 'uiux', 'debug'],
    goal: 'Build a small React + TS app from `npm create vite` without copying tutorials. Review a screen and name exactly what to fix.',
    project: 'Guild Tracker part 5: the React screen. Then a habit tracker in React + TypeScript on your own.',
  },
  {
    months: 'Month 4',
    title: 'Python, SQL & migrations',
    realms: ['py', 'sql', 'alembic'],
    goal: 'Write JOINs and GROUP BYs without looking anything up. Explain what Alembic does and run upgrade/downgrade yourself.',
    project: 'Guild Tracker parts 6–8: the quests table, a Python data layer, and your first migration.',
  },
  {
    months: 'Month 5',
    title: 'Data structures & algorithms I',
    realms: ['dsa'],
    goal: 'Say the Big-O of your own code. Solve easy LeetCode problems in 20 minutes.',
    project: 'Daily: 1 easy problem. Weekly: re-solve one from memory.',
  },
  {
    months: 'Month 6',
    title: 'Software design, servers & security',
    realms: ['dsa', 'software', 'servers', 'security'],
    goal: 'Design a feature on one page: the data, two options and the trade-offs. Build an authenticated API with proper status codes.',
    project: 'Mini project: connect your React app to your FastAPI backend with login.',
  },
  {
    months: 'Month 7',
    title: 'Shipping: Docker, CI/CD & system design I',
    realms: ['devops', 'design'],
    goal: 'Dockerize your full-stack app and run tests in GitHub Actions on every push.',
    project: 'Capstone part 1: your app in docker compose with CI.',
  },
  {
    months: 'Month 8',
    title: 'System design II & AWS',
    realms: ['design', 'aws'],
    goal: 'Whiteboard a URL shortener / news feed and defend the trade-offs. Deploy to AWS.',
    project: 'Capstone part 2: deploy to AWS (S3 + CloudFront for the frontend, ECS or Lambda for the API, RDS).',
  },
  {
    months: 'Month 9',
    title: 'AI engineering',
    realms: ['ai'],
    goal: 'Build a RAG feature, an agent loop and an MCP server. Measure them with evals and keep them safe with guardrails.',
    project: 'Capstone part 3: add an AI study-buddy to your app — RAG over your own notes, with citations.',
  },
]

export function Roadmap() {
  const { p } = useGame()
  return (
    <div className="page">
      <div className="page-head">
        <p className="eyebrow">Roadmap</p>
        <h1>Noob to job-ready in 9 months</h1>
        <p className="muted measure">
          At 20–30 minutes a day. Go faster if you can do more; the order matters more than the speed. Each month ends with a small project. Build the core{' '}
          <strong>yourself first</strong>, then direct an AI to extend it and review what it gives you.
        </p>
      </div>
      <ol className="timeline">
        {PHASES.map((phase) => (
          <li key={phase.months} className="phase">
            <span className="phase-month">{phase.months}</span>
            <div className="phase-body">
              <h3>{phase.title}</h3>
              <div className="phase-realms">
                {phase.realms.map((id) => {
                  const r = REALMS.find((x) => x.id === id)!
                  const done = r.lessons.filter((l) => p.completed[l.id]).length
                  return (
                    <a key={id} href={`#/realm/${id}`} className="realm-pill">
                      <RealmTile realm={r} size="sm" /> {r.name}
                      <span className="muted tnum">
                        {done}/{r.lessons.length}
                      </span>
                    </a>
                  )
                })}
              </div>
              <p>
                <strong>By the end you can</strong> {phase.goal.charAt(0).toLowerCase() + phase.goal.slice(1)}
              </p>
              <p className="muted">
                <strong>Project:</strong> {phase.project.replace(/^(Mini project|Capstone part \d): /, '')}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
