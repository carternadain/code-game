export type Knob = 'pad' | 'gap' | 'title' | 'shade' | 'line' | 'button'

export const KNOBS: Record<Knob, { label: string; min: number; max: number; unit: string }> = {
  pad: { label: 'Space around the edge', min: 0, max: 60, unit: 'px' },
  gap: { label: 'Space between things', min: 0, max: 48, unit: 'px' },
  title: { label: 'Title size', min: 10, max: 56, unit: 'px' },
  shade: { label: 'Text lightness', min: 0, max: 90, unit: '%' },
  line: { label: 'Space between lines', min: 80, max: 260, unit: '%' },
  button: { label: 'Button height', min: 16, max: 96, unit: 'px' },
}

export interface PixelLevel {
  id: string
  name: string
  title: string
  body: string
  button: string
  /** Where each slider starts (wrong on purpose). Only these sliders are shown. */
  start: Partial<Record<Knob, number>>
  /** The range that looks right. */
  goal: Partial<Record<Knob, [number, number]>>
  tips: Partial<Record<Knob, [low: string, high: string]>>
  win: string
}

/** Sliders a level doesn't show stay at these sensible values. */
export const BASE: Record<Knob, number> = { pad: 24, gap: 14, title: 24, shade: 32, line: 150, button: 44 }

const PAD: [string, string] = ['The text is squashed against the edge. Let it breathe.', 'So much space that the content looks lost.']
const GAP: [string, string] = ['Everything is stuck together, so nothing reads as a group.', 'The parts drift apart and stop feeling like one card.']
const TITLE: [string, string] = ["The title doesn't stand out from the text.", 'The title is shouting over everything else.']
const SHADE: [string, string] = ['Pure black on white is a bit harsh. Soften it slightly.', 'Too pale to read. Make the text darker.']
const LINE: [string, string] = ['The lines are nearly touching, which is tiring to read.', 'The lines are so far apart they stop feeling like one paragraph.']
const BUTTON: [string, string] = ['Too small for a thumb. Think 44 pixels.', 'The button is huge now. It only needs to fit a thumb.']

export const PIXEL_LEVELS: PixelLevel[] = [
  {
    id: 'breathe',
    name: 'Let it breathe',
    title: 'Trip to Lisbon',
    body: 'Four days, two friends and far too many custard tarts.',
    button: 'See photos',
    start: { pad: 3, gap: 1 },
    goal: { pad: [18, 34], gap: [10, 20] },
    tips: { pad: PAD, gap: GAP },
    win: 'Space is free, and it is the fastest way to make something look designed.',
  },
  {
    id: 'order',
    name: 'What do I read first?',
    title: 'Your order is on its way',
    body: 'It should arrive on Thursday between 9 and 12.',
    button: 'Track order',
    start: { title: 14, shade: 78, gap: 40 },
    goal: { title: [21, 32], shade: [12, 42], gap: [10, 22] },
    tips: { title: TITLE, shade: SHADE, gap: GAP },
    win: 'A title around one and a half to two times the text size gives the eye a clear starting point.',
  },
  {
    id: 'thumb',
    name: 'Made for thumbs',
    title: 'Book a table',
    body: 'Two people, tonight at 7:30. Free to cancel until 5.',
    button: 'Book now',
    start: { button: 20, pad: 54, title: 48 },
    goal: { button: [42, 58], pad: [16, 32], title: [20, 32] },
    tips: { button: BUTTON, pad: PAD, title: TITLE },
    win: 'Comfortable buttons matter more than fancy ones. Most people will meet your app on a phone.',
  },
  {
    id: 'all-of-it',
    name: 'Rescue the whole card',
    title: 'Why we sleep',
    body: 'While you sleep, your brain files away what you learned today. Skip the sleep and you skip the filing, which is why late-night cramming feels useful and mostly is not.',
    button: 'Keep reading',
    start: { pad: 6, gap: 44, title: 13, shade: 74, line: 95, button: 88 },
    goal: { pad: [18, 34], gap: [10, 22], title: [21, 34], shade: [12, 42], line: [135, 175], button: [42, 58] },
    tips: { pad: PAD, gap: GAP, title: TITLE, shade: SHADE, line: LINE, button: BUTTON },
    win: 'Six small choices, and the same words went from "homemade" to "I trust this".',
  },
]

/** 1 inside the goal range, dropping to 0 as you move away from it. */
export function knobScore(knob: Knob, value: number, [lo, hi]: [number, number]) {
  if (value >= lo && value <= hi) return 1
  const off = value < lo ? lo - value : value - hi
  return Math.max(0, 1 - off / ((KNOBS[knob].max - KNOBS[knob].min) * 0.4))
}

export function levelScore(level: PixelLevel, values: Partial<Record<Knob, number>>) {
  const knobs = Object.keys(level.goal) as Knob[]
  return Math.floor((knobs.reduce((sum, k) => sum + knobScore(k, values[k]!, level.goal[k]!), 0) / knobs.length) * 100)
}
