import test from 'node:test'
import assert from 'node:assert/strict'
import {
  courses,
  weekDays,
  planDay,
  sessionFor,
  moves,
  buildSteps,
  dateFrom,
  minutes,
  singleMove,
  weekFor,
} from '../src/training.ts'
import { initialTimer, tick, changeStep } from '../src/timer.ts'

test('跨月、跨年与调整进度不改变本地计划日', () => {
  const start = '2026-12-27'
  assert.equal(planDay(start, '2026-12-26'), 1)
  assert.equal(planDay(start, start), 1)
  assert.equal(planDay(start, '2027-01-03'), 8)
  for (let n = 1; n <= 84; n++) {
    assert.equal(planDay(dateFrom(start, 1 - n), start), n)
    assert.equal(weekDays(weekFor(n))[(n - 1) % 7], n)
  }
  assert.equal(planDay(start, '2027-06-05'), 84)
})

test('每周 6 节加 1 个休息日，课程时长包含热身、间歇和放松', () => {
  const plan = Array.from({ length: 84 }, (_, i) => sessionFor(i + 1))
  assert.equal(plan.filter((w) => !w.rest).length, 72)
  assert.equal(minutes(plan[0]), 12)
  for (const w of [...plan, ...courses]) {
    if (w.day) assert.equal(w.rest, w.day % 7 === 0)
    for (const easy of [false, true]) {
      const steps = buildSteps(w, easy)
      assert.equal(steps[0].stage, '热身')
      assert.equal(steps.at(-1).stage, '放松')
      assert.equal(
        steps.reduce((n, s) => n + s.seconds, 0),
        minutes(w) * 60,
      )
      steps.forEach((s, i) => {
        assert.ok(moves[s.move])
        if (s.stage === '训练') {
          if (easy) assert.equal(s.seconds, 20)
          assert.equal(steps[i + 1].stage, '间歇')
          assert.equal(s.seconds + steps[i + 1].seconds, 60)
        }
      })
    }
  }
})

test('完整跟练不计准备时间或超时，连续跳过间歇不会影响完成状态', () => {
  const steps = buildSteps(sessionFor(1), false)
  let t = tick(initialTimer(0), steps, 10000)
  assert.equal(t.active, 0)
  assert.equal(t.index, 0)
  t = tick(t, steps, 160000)
  assert.equal(t.index, 3)
  assert.equal(steps[t.index].stage, '间歇')
  t = changeStep(t, steps, 1, 160000)
  assert.equal(t.skipped, false)
  t = tick(t, steps, 900000)
  assert.equal(t.index, steps.length)
  assert.equal(t.active, 690000)
  assert.equal(tick(initialTimer(0), steps, 800000).active, 720000)
})

test('暂停不计时，跳过动作记作部分完成', () => {
  const steps = buildSteps(singleMove('bird'), false)
  let t = changeStep(initialTimer(0), steps, 1, 2000)
  assert.equal(t.skipped, false)
  t = tick(t, steps, 5200)
  t = tick({ ...t, paused: true }, steps, 15000)
  assert.equal(t.active, 3200)
  t = changeStep(t, steps, 1, 16000)
  assert.equal(t.index, 1)
  assert.equal(t.skipped, true)
  assert.equal(t.active, 3200)
})
