/** System Builder's rules: simple on purpose, but the trade-offs are the real ones. */
export type PartId = 'lb' | 'server' | 'cache' | 'queue' | 'db' | 'replica'
export type Build = Record<PartId, number>

export interface Part {
  id: PartId
  name: string
  cost: number
  max: number
  does: string
}

export const CAPACITY = 100

export const PARTS: Part[] = [
  { id: 'lb', name: 'Load balancer', cost: 1, max: 1, does: 'Shares visitors between your servers. Without it, only server 1 gets any.' },
  { id: 'server', name: 'Server', cost: 2, max: 4, does: 'Runs your code. Handles 100 requests a second.' },
  { id: 'cache', name: 'Cache', cost: 2, max: 1, does: 'Remembers popular answers, so most reads skip the database.' },
  { id: 'queue', name: 'Queue', cost: 2, max: 1, does: 'A waiting line for writes. The database takes them at its own speed.' },
  { id: 'db', name: 'Database', cost: 3, max: 1, does: 'Keeps your data for good. Handles 100 a second.' },
  { id: 'replica', name: 'Read copy', cost: 3, max: 3, does: 'A copy of the database that answers reads. Adds 100 reads a second.' },
]

export interface Mission {
  id: string
  title: string
  story: string
  rps: number
  /** 0–1: how many requests only look at data. The rest change it. */
  reads: number
  /** 0–1: share of reads a cache can answer. */
  cacheable: number
  budget: number
  /** One server stops halfway through. */
  crash?: boolean
  lesson: string
}

export const MISSIONS: Mission[] = [
  {
    id: 'first-users',
    title: 'Your first users',
    story: 'A few friends are trying your app. They need code that runs and a place to keep their data.',
    rps: 80,
    reads: 0.9,
    cacheable: 0.8,
    budget: 6,
    lesson: 'Start small. One server and one database is the right design for most new apps.',
  },
  {
    id: 'front-page',
    title: 'You hit the front page',
    story: 'Everyone is opening the same popular page at once.',
    rps: 250,
    reads: 0.9,
    cacheable: 0.8,
    budget: 13,
    lesson: 'More servers need a load balancer in front. When everyone reads the same thing, a cache protects the database.',
  },
  {
    id: 'crash',
    title: 'A server will crash',
    story: 'Halfway through, server 1 dies. Visitors should never notice.',
    rps: 180,
    reads: 0.9,
    cacheable: 0.8,
    budget: 13,
    crash: true,
    lesson: 'Have one more server than you need. Then losing one is boring instead of an emergency.',
  },
  {
    id: 'personal-feed',
    title: 'Everyone sees something different',
    story: 'Each visitor gets their own live feed, so there are no popular answers to remember.',
    rps: 240,
    reads: 0.9,
    cacheable: 0,
    budget: 17,
    lesson: "A cache only helps when answers repeat. When they don't, read copies share the work.",
  },
  {
    id: 'ticket-rush',
    title: 'Tickets go on sale',
    story: 'For one minute, almost everyone is buying, and every purchase must be saved.',
    rps: 200,
    reads: 0.1,
    cacheable: 0.8,
    budget: 11,
    lesson: 'Caches and copies only help reads. For a rush of writes, a queue lets people wait a moment instead of getting an error.',
  },
]

export const emptyBuild = (): Build => ({ lb: 0, server: 0, cache: 0, queue: 0, db: 0, replica: 0 })
export const costOf = (b: Build) => PARTS.reduce((sum, p) => sum + p.cost * b[p.id], 0)

export interface SimResult {
  /** Requests a second reaching each box. */
  servers: number[]
  db: number
  replicas: number[]
  problems: string[]
}

/** The share of its own top speed the database spends on queued writes. */
const QUEUE_PACE = 60

export function simulate(m: Mission, b: Build, crashed = false): SimResult {
  const problems: string[] = []
  const servers = Array.from({ length: b.server }, () => 0)
  if (!b.server) problems.push('Nobody is home. There is no server to run your code.')
  if (!b.db) problems.push('There is nowhere to save data. You need a database.')

  const first = crashed ? 1 : 0
  const alive = b.server - first
  if (b.server) {
    if (b.lb && alive > 0) for (let i = first; i < b.server; i++) servers[i] = m.rps / alive
    // Without a load balancer everyone goes to server 1, whether or not it is still running.
    else if (!crashed) servers[0] = m.rps
    if (crashed && !(b.lb && alive > 0)) {
      problems.push(alive > 0 ? 'Server 1 died and nothing sent visitors to the others.' : 'Your only server died, so the whole app went down.')
    } else if (servers.some((load) => load > CAPACITY)) {
      if (b.server > 1 && !b.lb) problems.push('Server 1 is drowning while the others sit idle. Nothing is sharing the visitors out.')
      else problems.push(crashed ? 'After the crash, the servers left could not keep up.' : 'Your servers are overloaded.')
    }
  }

  const reads = m.rps * m.reads * (b.cache ? 1 - m.cacheable : 1)
  const writes = m.rps * (1 - m.reads)
  const writeLoad = b.queue ? Math.min(writes, QUEUE_PACE) : writes
  let db = 0
  let replicas: number[] = []
  if (b.db) {
    // Copies only take reads; the main database takes every write plus its share of the reads.
    const copyLoad = b.replica ? Math.min((reads + writeLoad) / (b.replica + 1), reads / b.replica) : 0
    replicas = Array.from({ length: b.replica }, () => copyLoad)
    db = writeLoad + reads - copyLoad * b.replica
    if (db > CAPACITY || copyLoad > CAPACITY) {
      problems.push(writeLoad > reads ? 'The database is flooded with writes.' : 'The database is flooded with reads.')
    }
  }
  return { servers, db, replicas, problems }
}
