import { useGame } from '../game/GameContext'

/** Fisher–Yates. Pass a seeded `random` to get the same order every time. */
export function shuffle<T>(list: T[], random: () => number = Math.random): T[] {
  const out = [...list]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

/** Random numbers that repeat for the same seed text (so today's quest is the same all day). */
export function seeded(seed: string) {
  let h = 2166136261
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619)
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)
    h = (h + 0x6d2b79f5) | 0
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296
  }
}

/** Saves a finished run: XP (full for first-time clears, a little for repeats) and your best score. */
export function useArcade() {
  const { p, update, award } = useGame()
  const has = (id: string) => p.arcade.cleared.includes(id)
  const finish = (game: string, score: number, clearedIds: string[], reason: string) => {
    const fresh = clearedIds.filter((id) => !has(id))
    award(5 + fresh.length * 10 + (clearedIds.length - fresh.length) * 2, reason)
    update((prev) => ({
      ...prev,
      arcade: {
        ...prev.arcade,
        cleared: [...new Set([...prev.arcade.cleared, ...clearedIds])],
        best: { ...prev.arcade.best, [game]: Math.max(prev.arcade.best[game] ?? 0, score) },
      },
    }))
  }
  return { arcade: p.arcade, has, finish }
}
