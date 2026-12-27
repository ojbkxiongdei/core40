import { useEffect, useState } from 'react'
import { moves, type Move } from './training.ts'

type Point = [number, number]
type Limb = [Point, Point]
type Pose = {
  head: Point
  angle: number
  shoulder: Point
  hip: Point
  arm: Limb
  leg: Limb
  otherArm?: Limb
  otherLeg?: Limb
  front?: boolean
  foot?: number
  otherFoot?: number
}
function rotateFrom(p: Point, length: number, degrees: number): Point {
  const radians = (degrees * Math.PI) / 180
  return [p[0] + length * Math.cos(radians), p[1] + length * Math.sin(radians)]
}
function swap(p: Pose, flip: boolean): Pose {
  if (!flip) return p
  return {
    ...p,
    arm: p.otherArm ?? p.arm,
    otherArm: p.otherArm ? p.arm : undefined,
    leg: p.otherLeg ?? p.leg,
    otherLeg: p.leg,
    foot: p.otherFoot ?? p.foot,
    otherFoot: p.foot,
  }
}
function pose(move: Move, t: number, flip: boolean): Pose {
  const standing: Pose = {
    head: [160, 30],
    angle: 0,
    shoulder: [158, 57],
    hip: [155, 119],
    arm: [
      [162, 88],
      [162, 117],
    ],
    leg: [
      [160, 156],
      [157, 192],
    ],
    otherArm: [
      [155, 88],
      [152, 117],
    ],
    otherLeg: [
      [150, 156],
      [147, 192],
    ],
  }
  const floor: Pose = {
    head: [61, 181],
    angle: -86,
    shoulder: [89, 181],
    hip: [155, 181],
    arm: [
      [121, 189],
      [150, 191],
    ],
    leg: [
      [188, 145],
      [210, 190],
    ],
    otherLeg: [
      [181, 145],
      [200, 190],
    ],
  }
  switch (move) {
    case 'bird': {
      const shoulder: Point = [201, 133],
        hip: Point = [130, 133]
      const elbow = rotateFrom(shoulder, 32, 90 - 92 * t)
      const knee = rotateFrom(hip, 58, 90 + 90 * t)
      return swap(
        {
          head: [228, 115],
          angle: 78,
          shoulder,
          hip,
          arm: [elbow, rotateFrom(elbow, 29, 90 - 92 * t)],
          otherArm: [
            [197, 165],
            [197, 194],
          ],
          leg: [
            [130, 192],
            [83, 192],
          ],
          otherLeg: [knee, [knee[0] - 47, knee[1]]],
          foot: 167,
          otherFoot: 167 - 32 * t,
        },
        flip,
      )
    }
    case 'plank':
    case 'kneel': {
      const knee = move === 'kneel'
      return {
        head: [248, 136 + t],
        angle: 72,
        shoulder: [220, 153 + t],
        hip: [151, 164 + (knee ? 10 : 0) + t],
        arm: [
          [218, 194],
          [254, 194],
        ],
        otherArm: [
          [211, 192],
          [245, 192],
        ],
        leg: knee
          ? [
              [100, 192],
              [55, 189],
            ]
          : [
              [97, 172],
              [42, 180],
            ],
        foot: knee ? 174 : 73,
      }
    }
    case 'slide':
      return swap(
        {
          ...floor,
          leg: [
            [188 + 19 * t, 145 + 35 * t],
            [210 + 45 * t, 190],
          ],
          foot: -50 * t,
          otherFoot: 0,
        },
        flip,
      )
    case 'crunch':
      return {
        ...floor,
        head: [61 + 9 * t, 181 - 39 * t],
        angle: -85 + 38 * t,
        shoulder: [89 + 6 * t, 181 - 25 * t],
        arm: [
          [123 + 8 * t, 172 - 24 * t],
          [156 + 10 * t, 171 - 20 * t],
        ],
      }
    case 'bridge':
      return {
        ...floor,
        hip: [155 - 4 * t, 181 - 32 * t],
        leg: [
          [188, 145 - 15 * t],
          [210, 190],
        ],
        otherLeg: [
          [181, 145 - 15 * t],
          [200, 190],
        ],
      }
    case 'deadbug': {
      const elbow = rotateFrom(floor.shoulder, 34, -90 - 67 * t)
      const knee = rotateFrom(floor.hip, 49, -90 + 65 * t)
      return swap(
        {
          ...floor,
          arm: [elbow, rotateFrom(elbow, 32, -90 - 67 * t)],
          otherArm: [
            [94, 147],
            [94, 115],
          ],
          leg: [
            [157, 133],
            [202, 133],
          ],
          otherLeg: [knee, rotateFrom(knee, 45, -8 * t)],
          foot: -24,
        },
        flip,
      )
    }
    case 'wall':
      return {
        ...standing,
        head: [183 + 33 * t, 36 + 14 * t],
        angle: 11 + 19 * t,
        shoulder: [175 + 27 * t, 64 + 9 * t],
        hip: [157 + 15 * t, 125 + 5 * t],
        arm: [
          [206 - 3 * t, 65 + 31 * t],
          [239, 63],
        ],
        leg: [
          [147 + 8 * t, 157],
          [135, 192],
        ],
        otherArm: undefined,
        otherLeg: [
          [142 + 8 * t, 157],
          [130, 192],
        ],
      }
    case 'squat':
      return {
        ...standing,
        head: [164 + 17 * t, 30 + 48 * t],
        angle: 17 * t,
        shoulder: [160 + 6 * t, 57 + 47 * t],
        hip: [155 - 34 * t, 119 + 30 * t],
        arm: [
          [193 + 5 * t, 62 + 45 * t],
          [224 + 6 * t, 60 + 37 * t],
        ],
        otherArm: undefined,
        leg: [
          [161 + 14 * t, 156 - 10 * t],
          [157, 192],
        ],
        otherLeg: [
          [152 + 14 * t, 156 - 10 * t],
          [148, 192],
        ],
      }
    case 'reach':
      return {
        ...standing,
        arm: [
          [159 + 30 * t, 88 - 28 * t],
          [183 + 38 * t, 65 - 5 * t],
        ],
        otherArm: undefined,
      }
    case 'calf':
      return {
        ...standing,
        head: [160, 30 - 10 * t],
        shoulder: [158, 57 - 10 * t],
        hip: [155, 119 - 10 * t],
        leg: [
          [160, 156 - 10 * t],
          [157, 192 - 9 * t],
        ],
        otherLeg: [
          [150, 156 - 10 * t],
          [147, 192 - 9 * t],
        ],
        foot: 33 * t,
        arm: [
          [162, 88 - 10 * t],
          [162, 117 - 10 * t],
        ],
        otherArm: undefined,
      }
    case 'march':
    case 'high': {
      const lift = move === 'high' ? 1 : 0.58
      const up: Limb = [
        [160 + 37 * t * lift, 156 - 40 * t * lift],
        [157 + 27 * t * lift, 192 - 35 * t * lift],
      ]
      const drive: Limb = [
        [152 + 26 * t, 88 - 6 * t],
        [179 + 25 * t, 82 - 24 * t],
      ]
      const back: Limb = [
        [160 - 23 * t, 88 - 1 * t],
        [181 - 22 * t, 88 + 14 * t],
      ]
      return {
        ...standing,
        leg: flip ? up : standing.leg,
        otherLeg: flip ? standing.otherLeg : up,
        arm: flip ? back : drive,
        otherArm: flip ? drive : back,
      }
    }
    case 'stretch': {
      const d = flip ? -1 : 1
      const elbow = rotateFrom([160 + (24 * t - 17) * d, 62 + 8 * t], 36, 90 + d * 169 * t)
      const a: Limb = [elbow, rotateFrom(elbow, 36, 90 + d * 232 * t)]
      const b: Limb = [
        [160 + (31 + 22 * t) * d, 89 + 9 * t],
        [160 + (27 + 21 * t) * d, 119 + 7 * t],
      ]
      return {
        ...standing,
        front: true,
        head: [160 + 35 * d * t, 35 + 11 * t],
        angle: d * 25 * t,
        hip: [160, 123],
        shoulder: [160 + 24 * d * t, 62 + 8 * t],
        arm: flip ? b : a,
        otherArm: flip ? a : b,
        leg: [
          [142, 157],
          [136, 192],
        ],
        otherLeg: [
          [178, 157],
          [184, 192],
        ],
      }
    }
    case 'step':
    case 'breathe': {
      const step = move === 'step'
      const x = step ? 36 : 20
      const a: Limb = [
        [142, 156],
        [140 - (step && !flip ? 36 * t : 0), 192],
      ]
      const b: Limb = [
        [178, 156],
        [180 + (step && flip ? 36 * t : 0), 192],
      ]
      return {
        ...standing,
        front: true,
        hip: [160, 119],
        shoulder: [160, 57],
        leg: a,
        otherLeg: b,
        arm: [
          [132 - x * 0.7 * t, 90 - 30 * t],
          [128 - x * 1.6 * t, 119 - 62 * t],
        ],
        otherArm: [
          [188 + x * 0.7 * t, 90 - 30 * t],
          [192 + x * 1.6 * t, 119 - 62 * t],
        ],
      }
    }
  }
}

function line(a: Point, b: Point, width: number, color: string) {
  return (
    <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={color} strokeWidth={width} strokeLinecap="round" />
  )
}
const between = (a: Point, b: Point, t: number): Point => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
const offset = (p: Point, x: number): Point => [p[0] + x, p[1]]

function Figure({ p }: { p: Pose }) {
  const { shoulder: s, hip: h, head, front } = p
  const skin = '#ebaa7c',
    shorts = '#394457',
    shirt = '#bafd46'
  function arm([elbow, wrist]: Limb, far = false) {
    const start = offset(s, front ? (far ? 17 : -17) : 0)
    const color = far && !front ? '#ba7957' : skin
    return (
      <g>
        {line(start, elbow, 13, color)}
        {line(elbow, wrist, 11, color)}
        {line(start, between(start, elbow, 0.42), 18, far && !front ? '#8ebf3e' : '#abe044')}
        {line(wrist, between(elbow, wrist, 1.14), 12, color)}
      </g>
    )
  }
  function leg([knee, ankle]: Limb, far = false) {
    const start = offset(h, front ? (far ? 9 : -9) : 0)
    const color = far && !front ? '#bb805e' : skin
    const end = between(start, knee, 0.62)
    return (
      <g>
        {line(start, knee, 18, color)}
        {line(knee, ankle, 14, color)}
        {line(start, end, 24, far && !front ? '#222b38' : shorts)}
        {line(between(knee, ankle, 0.78), ankle, 14, '#eceff2')}
        <g
          transform={`translate(${ankle}) rotate(${front ? 0 : ((far ? p.otherFoot : p.foot) ?? p.foot ?? 0)})`}
        >
          <path d={front ? 'M-8 -2H8L10 8H-10Z' : 'M-8 -4H5Q9 1 18 2L22 7H-8Z'} fill="#738198" />
          <path d={front ? 'M-10 8H10' : 'M-8 8H22'} stroke="#f1f3f5" strokeWidth="3" />
        </g>
      </g>
    )
  }
  return (
    <>
      {p.otherLeg && leg(p.otherLeg, true)}
      {p.otherArm && arm(p.otherArm, true)}
      {line(s, head, 14, skin)}
      {line(s, h, front ? 37 : 30, shirt)}
      {line(h, between(h, s, 0.1), front ? 36 : 30, shorts)}
      {leg(p.leg)}
      <g transform={`translate(${head}) rotate(${p.angle})`}>
        <rect x="-13" y="-16" width="26" height="32" rx="12" fill={skin} />
        {!front && <path d="M12 -3L16 5H11" fill={skin} />}
        <path d="M-13 6Q-22 -15 -9 -18Q-2 -23 14 -16L13 -7Q4 -6 -2 -10L-8 -8L-10 4Z" fill="#303744" />
        <path d="M-13 -6L-11 0L-8 -6" fill="#77808c" />
        {!front && <circle cx="-6" cy="3" r="3.7" fill="#db966b" />}
        <circle cx={front ? 5 : 9} cy="1" r="1.45" fill="#352f2f" />
        {front && <circle cx="-5" cy="1" r="1.45" fill="#352f2f" />}
        <path d={front ? 'M-3 9Q0 10 3 9' : 'M6 9L11 9'} stroke="#874e38" fill="none" strokeLinecap="round" />
      </g>
      {arm(p.arm)}
    </>
  )
}

export default function PoseArt({ move, animate = false }: { move: Move; animate?: boolean }) {
  const [time, setTime] = useState<number>()
  useEffect(() => {
    if (!animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const start = performance.now()
    const frame = setInterval(() => setTime((performance.now() - start) / 1000), 40)
    return () => clearInterval(frame)
  }, [animate, move])
  const speed = move === 'march' || move === 'high' ? 1.1 : move === 'stretch' || move === 'breathe' ? 5 : 3.6
  const t = time !== undefined ? (1 - Math.cos((2 * Math.PI * time) / speed)) / 2 : 1
  const p = pose(move, t, time !== undefined && Math.floor(time / speed) % 2 === 1)
  return (
    <svg className="pose" role="img" aria-label={moves[move][0] + '动作示意'} viewBox="0 0 320 218">
      <ellipse cx="160" cy="202" rx="127" ry="5" fill="#0004" />
      <path d="M30 202H290" stroke="#616978" strokeWidth="1.5" strokeLinecap="round" />
      {move === 'wall' && <path d="M246 28V201" stroke="#66717f" strokeWidth="4" strokeLinecap="round" />}
      <Figure p={p} />
    </svg>
  )
}
