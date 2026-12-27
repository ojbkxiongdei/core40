import type { Step } from './training.ts'

export type Timer = {
  index: number
  elapsed: number
  active: number
  skipped: boolean
  paused: boolean
  stamp: number
}
export const prepare = 10
export const initialTimer = (stamp: number): Timer => ({
  index: -1,
  elapsed: 0,
  active: 0,
  skipped: false,
  paused: false,
  stamp,
})

export function tick(timer: Timer, steps: Step[], now: number): Timer {
  if (timer.paused || timer.index >= steps.length) return timer
  let { index, elapsed, active } = timer
  let delta = Math.max(0, now - timer.stamp)
  while (index < steps.length && delta > 0) {
    const length = (index < 0 ? prepare : steps[index].seconds) * 1000
    const used = Math.min(delta, length - elapsed)
    if (index >= 0) active += used
    delta -= used
    elapsed += used
    if (elapsed >= length) {
      index++
      elapsed = 0
    }
  }
  return { ...timer, index, elapsed, active, stamp: now }
}

export function changeStep(t: Timer, steps: Step[], direction: number, now: number): Timer {
  const skipping = direction > 0 && t.index >= 0 && steps[t.index]?.stage !== '间歇'
  return {
    ...t,
    index: Math.min(steps.length, Math.max(0, t.index + direction)),
    elapsed: 0,
    stamp: now,
    skipped: t.skipped || skipping,
  }
}
