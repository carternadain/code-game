import { useSyncExternalStore } from 'react'

const KEY = 'code-quest:sound'
const listeners = new Set<() => void>()
let on = (() => {
  try {
    return localStorage.getItem(KEY) !== 'off'
  } catch {
    return true
  }
})()

export function useSound() {
  const enabled = useSyncExternalStore(
    (fn) => {
      listeners.add(fn)
      return () => listeners.delete(fn)
    },
    () => on,
  )
  const toggle = () => {
    on = !on
    try {
      localStorage.setItem(KEY, on ? 'on' : 'off')
    } catch {
      /* storage blocked: the choice just lasts until you reload */
    }
    listeners.forEach((fn) => fn())
    if (on) play('right')
  }
  return { enabled, toggle }
}

/** [pitch in Hz, start in seconds, length in seconds] */
const TUNES = {
  right: [
    [660, 0, 0.09],
    [880, 0.08, 0.14],
  ],
  wrong: [
    [220, 0, 0.12],
    [165, 0.1, 0.18],
  ],
  hit: [
    [180, 0, 0.07],
    [120, 0.05, 0.12],
  ],
  win: [
    [523, 0, 0.12],
    [659, 0.11, 0.12],
    [784, 0.22, 0.12],
    [1047, 0.33, 0.28],
  ],
} as const

let audio: AudioContext | null = null

/** Tiny synth beeps, so there are no sound files to download. */
export function play(tune: keyof typeof TUNES) {
  if (!on) return
  try {
    audio ??= new AudioContext()
    if (audio.state === 'suspended') void audio.resume()
    for (const [pitch, start, length] of TUNES[tune]) {
      const osc = audio.createOscillator()
      const gain = audio.createGain()
      const t = audio.currentTime + start
      osc.type = 'square'
      osc.frequency.value = pitch
      gain.gain.setValueAtTime(0.05, t)
      gain.gain.exponentialRampToValueAtTime(0.0001, t + length)
      osc.connect(gain).connect(audio.destination)
      osc.start(t)
      osc.stop(t + length)
    }
  } catch {
    /* no audio on this device */
  }
}
