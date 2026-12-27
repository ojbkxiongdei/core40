export const moves = {
  bird: [
    '鸟狗式',
    '核心',
    '四点跪撑，手在肩下，膝在髋下。',
    '呼气，伸出对侧手脚，停一拍后收回，左右交替。',
    '骨盆朝向地面。觉得不稳时，只伸腿或只抬手。',
  ],
  bridge: [
    '臀桥',
    '臀腿',
    '仰卧屈膝，双脚与髋同宽，脚掌踩实。',
    '呼气收紧臀部，抬髋至肩、髋、膝接近一条直线，再缓慢落下。',
    '不要用腰向上顶。可以降低抬髋高度。',
  ],
  deadbug: [
    '仰卧死虫式',
    '核心',
    '仰卧，双手指向天花板，屈髋屈膝抬腿。',
    '呼气，对侧手脚缓慢向远处伸展，吸气收回后换边。',
    '保持腰背稳定。要是腰部拱起，缩短伸腿距离。',
  ],
  kneel: [
    '跪姿平板支撑',
    '核心',
    '前臂撑地，肘在肩下，膝盖落在软垫上。',
    '收紧腹部与臀部，保持头、肩、髋、膝在一条直线上。',
    '均匀呼吸，腰部开始下沉就放松休息。',
  ],
  crunch: [
    '小幅卷腹',
    '核心',
    '仰卧屈膝，脚掌踩地，双手轻放大腿前侧。',
    '呼气，让肋骨靠近骨盆，抬起肩胛骨，再慢慢落回去。',
    '下巴微收，不要用颈部发力。可以只轻轻抬肩。',
  ],
  plank: [
    '平板支撑',
    '核心',
    '前臂贴地，双肘在肩的正下方，脚尖撑地。',
    '轻收下巴，腹部收紧，从头到脚保持一条直线。',
    '保持呼吸。无法维持姿势时，双膝落地或提前休息。',
  ],
  slide: [
    '仰卧滑腿',
    '核心',
    '仰卧屈膝，双脚着地，手臂放在体侧。',
    '轻收腹部，呼气时一侧脚跟慢慢向前滑，吸气收回并换边。',
    '让骨盆保持不动。只滑到腰背能保持稳定的位置。',
  ],
  squat: [
    '徒手深蹲',
    '臀腿',
    '两脚略宽于髋，脚尖稍向外，双手向前伸。',
    '吸气时臀部向后下方坐，脚掌踩实，呼气时站直。',
    '膝盖朝向脚尖，先从浅蹲开始。',
  ],
  calf: [
    '站姿提踵',
    '臀腿',
    '双脚与髋同宽，站稳后放松双肩。',
    '缓缓抬起脚跟，停一拍，控制脚跟落回地面。',
    '别向前冲。需要时可以扶住墙壁保持平衡。',
  ],
  wall: [
    '靠墙俯卧撑',
    '上肢',
    '面对墙壁，双手与肩同高，略宽于肩。',
    '身体保持平直，弯肘让胸部靠近墙面，再用手推回。',
    '脚离墙越近越轻松，避免耸肩。',
  ],
  reach: [
    '站姿前推',
    '上肢',
    '两脚分开站稳，双肘弯曲，双手收在胸前。',
    '缓慢向前推出双手，再把手肘拉回，轻轻夹紧肩胛骨。',
    '双肩下沉，手肘保留一点弯曲，不要锁死。',
  ],
  march: [
    '原地踏步',
    '全身',
    '站直，双膝放松，双臂自然下垂。',
    '左右脚交替小步抬起，对侧手臂随步伐前后摆动。',
    '从慢速开始，脚掌轻柔落地，随时可以放慢。',
  ],
  high: [
    '交替提膝',
    '全身',
    '双脚与髋同宽，身体保持直立，屈肘准备摆臂。',
    '呼气时抬起一侧膝盖，对侧手臂向前摆，轻轻落脚后换边。',
    '不需要跳跃，抬到舒适高度即可。',
  ],
  step: [
    '侧向点步',
    '全身',
    '双脚并拢站稳，膝盖微屈，手臂自然放松。',
    '一只脚向侧面点地，同时抬臂向两侧展开，收回后换边。',
    '脚尖朝前，重心保持平稳。肩部不适时降低抬臂高度。',
  ],
  stretch: [
    '站姿体侧伸展',
    '放松',
    '双脚分开，站稳，肩膀放松。',
    '一手举过头顶，身体缓慢向另一侧延展，回正后换边。',
    '髋部朝前，拉到有轻微牵拉感即可，避免弹震。',
  ],
  breathe: [
    '站姿调息',
    '放松',
    '站稳后放松肩颈，双臂自然下垂。',
    '吸气时双臂轻轻从两侧抬起，呼气时慢慢放低。',
    '按照自己舒服的呼吸节奏完成，避免憋气。',
  ],
} as const

export type Move = keyof typeof moves
export const moveKeys = Object.keys(moves) as Move[]
export const pad = (n: number) => String(n).padStart(2, '0')
export const clock = (s: number) => pad(Math.floor(s / 60)) + ':' + pad(Math.floor(s % 60))
const embeddedImages: Record<string, string> =
  typeof document === 'undefined'
    ? {}
    : JSON.parse(document.getElementById('embedded-images')?.textContent || '{}')
export const imageUrl = (name: string) => embeddedImages[name] ?? './images/' + name + '.webp'
export const localDate = (d = new Date()) =>
  [d.getFullYear(), pad(d.getMonth() + 1), pad(d.getDate())].join('-')
export const dayGap = (start: string, end: string) =>
  Math.round((Date.parse(end) - Date.parse(start)) / 86400000)
export function dateFrom(start: string, days: number) {
  const d = new Date(start + 'T12:00:00')
  d.setDate(d.getDate() + days)
  return localDate(d)
}

export const phases = ['基础唤醒', '力量提升', '核心进阶']
export const levels = ['零基础', '初级', '进阶']
export const phaseFor = (day: number) => Math.floor((day - 1) / 28)
export const weekFor = (day: number) => Math.ceil(day / 7)
export const weekDays = (week: number) => Array.from({ length: 7 }, (_, i) => (week - 1) * 7 + i + 1)
export const planDay = (start: string, today: string) => Math.min(84, Math.max(1, dayGap(start, today) + 1))
export const safety =
  '如有伤病、慢性病或近期做过手术，请先咨询医生。训练中出现疼痛、胸闷、头晕或异常气短时立即停止，必要时及时就医。'

export type Workout = {
  id: string
  title: string
  name: string
  photo: string
  category: string
  level: number
  desc: string
  exercises: Move[]
  rounds: number
  work: number
  day?: number
  rest?: boolean
  single?: boolean
}

type Template = [string, string, string, string, string, Move[], Move[], Move[]]
const week: Template[] = [
  [
    '核心激活',
    '核心激活训练',
    'hero',
    '核心',
    '用低冲击的垫上动作找到腹部发力的感觉。慢慢做，保持呼吸，动作变形时可以随时休息。',
    ['bird', 'kneel', 'slide', 'bridge'],
    ['bird', 'kneel', 'deadbug', 'bridge', 'crunch'],
    ['bird', 'plank', 'deadbug', 'bridge', 'crunch', 'slide'],
  ],
  [
    '低冲击有氧',
    '低冲击有氧',
    'march',
    '有氧',
    '用踏步和侧移提高活动量。保持脚步轻稳，选择还能说完整句子的节奏。',
    ['march', 'step', 'high', 'reach', 'calf'],
    ['march', 'step', 'high', 'reach', 'calf', 'step'],
    ['march', 'step', 'high', 'reach', 'calf', 'step', 'high'],
  ],
  [
    '全身力量',
    '徒手全身力量',
    'squat',
    '力量',
    '准备一面稳固的墙和一小块空地。练习下蹲、推墙和伸髋，让上下肢一起参与。',
    ['squat', 'wall', 'calf', 'bird', 'bridge'],
    ['squat', 'wall', 'calf', 'bird', 'bridge', 'kneel'],
    ['squat', 'wall', 'calf', 'squat', 'bird', 'bridge', 'plank'],
  ],
  [
    '拉伸放松',
    '舒缓拉伸放松',
    'stretch',
    '放松',
    '今天以恢复为主。轻柔地活动全身，配合自然呼吸。如果仍然感到疲劳，可以完整休息一天。',
    ['march', 'stretch', 'reach', 'breathe'],
    ['march', 'stretch', 'reach', 'breathe'],
    ['march', 'stretch', 'reach', 'breathe'],
  ],
  [
    '腹部强化',
    '腹部强化训练',
    'crunch',
    '核心',
    '从稳定骨盆开始，学习呼气时收紧腹部。动作不需要做很大，逐渐增加控制时间。',
    ['slide', 'crunch', 'bridge', 'bird'],
    ['slide', 'crunch', 'bridge', 'bird', 'deadbug'],
    ['deadbug', 'crunch', 'bridge', 'slide', 'bird', 'plank'],
  ],
  [
    '全身燃脂',
    '全身有氧循环',
    'coach',
    '有氧',
    '跟随节奏交替踏步和提膝。全程无跳跃，脚下留出侧向移动的空间。',
    ['march', 'reach', 'step', 'high', 'march', 'step'],
    ['march', 'reach', 'step', 'high', 'march', 'step', 'calf'],
    ['march', 'reach', 'step', 'high', 'march', 'step', 'calf', 'high'],
  ],
  [
    '休息日',
    '休息与恢复',
    'shoulder',
    '放松',
    '今天没有必做的训练，给身体留出恢复时间。想活动一下，也可以选做这组轻柔的呼吸和伸展练习。',
    ['breathe', 'stretch'],
    ['breathe', 'stretch'],
    ['breathe', 'stretch'],
  ],
]

export function sessionFor(day: number): Workout {
  const i = (day - 1) % 7
  const p = phaseFor(day)
  const [name, title, photo, category, desc, base, mid, advanced] = week[i]
  const gentle = category === '放松'
  return {
    id: 'day-' + day,
    day,
    title,
    name,
    photo,
    category,
    desc,
    rest: i === 6,
    level: gentle ? 0 : p,
    exercises: [base, mid, advanced][p],
    rounds: gentle ? 1 : 2,
    work: gentle ? 40 : [30, 35, 40][p] + [0, 3, 5, 0][(weekFor(day) - 1) % 4],
  }
}

const courseList: [string, string, string, number, string, Move[], number][] = [
  [
    '腹肌基础强化',
    'crunch',
    '核心',
    1,
    '从滑腿过渡到小幅卷腹，练习腹部主动收紧，注意放松颈肩。',
    ['slide', 'crunch', 'deadbug', 'bridge'],
    2,
  ],
  [
    '无跳跃有氧燃脂',
    'march',
    '有氧',
    0,
    '从原地踏步开始，在家也可以轻松进行低冲击有氧训练。',
    ['march', 'step', 'reach', 'high', 'calf', 'step', 'high', 'march'],
    2,
  ],
  [
    '徒手全身塑形',
    'squat',
    '力量',
    1,
    '用自身体重练习推、蹲和伸髋，准备一面稳固的墙即可。',
    ['squat', 'wall', 'calf', 'bird', 'bridge'],
    3,
  ],
  [
    '睡前全身拉伸',
    'stretch',
    '放松',
    0,
    '用舒适的动作幅度伸展体侧，放松肩颈，配合缓慢的呼吸。',
    ['stretch', 'reach', 'breathe', 'stretch'],
    1,
  ],
  [
    '核心稳定挑战',
    'bird',
    '核心',
    2,
    '在支撑和伸展中控制骨盆，逐步提升核心耐力。',
    ['bird', 'plank', 'deadbug', 'crunch', 'bridge'],
    3,
  ],
  [
    '臀腿力量入门',
    'bridge',
    '力量',
    0,
    '从站姿到仰卧，练习腿部控制和臀部发力。',
    ['calf', 'squat', 'bridge'],
    2,
  ],
  [
    '久坐肩背舒展',
    'shoulder',
    '放松',
    0,
    '工作间隙起身走一走，轻柔活动肩膀和背部。',
    ['breathe', 'reach', 'stretch'],
    1,
  ],
  [
    '晨间活力唤醒',
    'coach',
    '有氧',
    0,
    '从舒缓的节奏开始，用站姿动作唤醒身体。',
    ['march', 'reach', 'step', 'high'],
    2,
  ],
]
export const courses: Workout[] = courseList.map(
  ([title, photo, category, level, desc, exercises, rounds]) => ({
    id: photo,
    name: title,
    title,
    photo,
    category,
    level,
    desc,
    exercises,
    rounds,
    work: [30, 35, 40][level],
  }),
)

export function singleMove(key: Move): Workout {
  const [title, category, desc] = moves[key]
  return {
    id: 'move-' + key,
    title,
    name: title,
    photo: '',
    category,
    level: 0,
    desc,
    exercises: [key],
    rounds: 1,
    work: 30,
    single: true,
  }
}

export type Step = { move: Move; stage: '热身' | '训练' | '间歇' | '放松'; seconds: number; round?: number }
const easier: Partial<Record<Move, Move>> = {
  plank: 'kneel',
  deadbug: 'slide',
  high: 'march',
  crunch: 'slide',
}
export function buildSteps(w: Workout, easy: boolean): Step[] {
  const seconds = easy ? Math.min(w.work, 20) : w.work
  if (w.single) return [{ move: w.exercises[0], stage: '训练', seconds }]
  const steps: Step[] = [
    { move: 'march', stage: '热身', seconds: 60 },
    { move: 'reach', stage: '热身', seconds: 60 },
  ]
  for (let round = 1; round <= w.rounds; round++) {
    w.exercises.forEach((key) => {
      const move = easy ? (easier[key] ?? key) : key
      steps.push(
        { move, stage: '训练', seconds, round },
        { move, stage: '间歇', seconds: 60 - seconds, round },
      )
    })
  }
  steps.push({ move: 'stretch', stage: '放松', seconds: 60 }, { move: 'breathe', stage: '放松', seconds: 60 })
  return steps
}
export const minutes = (w: Workout) => w.exercises.length * w.rounds + 4
export type Entry = { date: string; title: string; seconds: number; id: string; full: boolean; easy: boolean }
export type Measure = { date: string; weight?: number; waist?: number }
export type UserData = {
  first: string
  nickname: string
  easy: boolean
  sound: boolean
  saved: string[]
  history: Entry[]
  measures: Measure[]
}

export function newData(): UserData {
  return {
    first: localDate(),
    nickname: '训练者',
    easy: false,
    sound: true,
    saved: [],
    history: [],
    measures: [],
  }
}
