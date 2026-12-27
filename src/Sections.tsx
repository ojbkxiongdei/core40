import { useState } from 'react'
import {
  ArrowDownRight,
  ArrowUpRight,
  BadgeCheck,
  Bookmark,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  Info,
  NotebookPen,
  Plus,
  Search,
  Utensils,
} from 'lucide-react'
import {
  courses,
  dateFrom,
  imageUrl,
  levels,
  localDate,
  minutes,
  moveKeys,
  moves,
  pad,
  phases,
  phaseFor,
  safety,
  sessionFor,
  weekDays,
  weekFor,
  type Entry,
  type Measure,
  type Move,
  type UserData,
  type Workout,
} from './training.ts'
import { CourseGrid, Heading, Modal, PageTitle, WeekStrip, type CourseProps } from './ui'
import PoseArt from './Pose'
import { EasyToggle } from './Workout'

function Filters({
  options,
  value,
  change,
}: {
  options: string[]
  value: string
  change: (v: string) => void
}) {
  return (
    <div className="filters">
      {options.map((option) => (
        <button aria-pressed={option === value} key={option} onClick={() => change(option)}>
          {option}
        </button>
      ))}
    </div>
  )
}

export function Courses({ personal, ...props }: CourseProps & { personal: boolean }) {
  const [filter, setFilter] = useState('全部')
  const items = courses.filter(
    (w) => (!personal || props.saved.includes(w.id)) && (filter === '全部' || filter === w.category),
  )
  return (
    <>
      <PageTitle title={personal ? '我的收藏' : '全部课程'} back />
      <Filters options={['全部', '核心', '有氧', '力量', '放松']} value={filter} change={setFilter} />
      {items.length > 0 ? (
        <CourseGrid {...props} items={items} />
      ) : (
        <div className="empty panel">
          <Bookmark className="green" size={34} />
          <h3>这里还没有收藏的课程</h3>
          <p>点课程图片右上角的书签，就能把喜欢的课程留在这里。</p>
          <a className="primary" href="#courses">
            浏览课程
          </a>
        </div>
      )}
    </>
  )
}

export function Moves({ choose }: { choose: (key: Move) => void }) {
  const [filter, setFilter] = useState('全部')
  const [query, setQuery] = useState('')
  const keys = moveKeys.filter(
    (k) =>
      (filter === '全部' || moves[k][1] === filter) && moves[k].slice(0, 2).join('').includes(query.trim()),
  )
  return (
    <>
      <PageTitle title="动作库" sub="点开动作查看动态示范和发力要点，也可以单独跟练。" />
      <div className="toolbar">
        <Filters
          options={['全部', '核心', '全身', '臀腿', '上肢', '放松']}
          value={filter}
          change={setFilter}
        />
        <label className="search">
          <Search size={19} />
          <input
            type="search"
            aria-label="搜索动作"
            placeholder="搜索动作"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>
      <div className="moves-grid">
        {keys.map((k) => (
          <button key={k} className="move-tile panel" onClick={() => choose(k)}>
            <PoseArt move={k} />
            <div>
              <h3>{moves[k][0]}</h3>
              <small>{moves[k][1]}</small>
            </div>
          </button>
        ))}
      </div>
      {!keys.length && (
        <div className="empty panel">
          <p>没有找到匹配的动作</p>
          <button
            className="secondary"
            onClick={() => {
              setFilter('全部')
              setQuery('')
            }}
          >
            查看全部动作
          </button>
        </div>
      )}
    </>
  )
}

const phaseText = [
  '先掌握呼吸和发力，动作幅度以舒适为准。',
  '加入死虫式等动作，延长每组的发力时间。',
  '尝试完整平板支撑，逐步增加训练量。',
]
export function Plan({
  data,
  day,
  choose,
  setDay,
}: {
  data: UserData
  day: number
  choose: (w: Workout) => void
  setDay: (day: number) => void
}) {
  const [week, changeWeek] = useState(weekFor(day))
  const [adjusting, setAdjusting] = useState(false)
  const [chosen, setChosen] = useState(day)
  const phase = phaseFor(week * 7)
  const workouts = weekDays(week).map(sessionFor)
  const done = workouts.filter((w) => !w.rest && data.history.some((e) => e.id === w.id && e.full)).length
  return (
    <>
      <div className="plan-title">
        <PageTitle title="六块腹肌养成计划" sub="12 周居家训练 · 徒手练核心，配合全身力量、有氧和恢复。" />
        <button
          className="secondary compact"
          onClick={() => {
            setChosen(day)
            setAdjusting(true)
          }}
        >
          <CalendarDays size={18} />
          调整进度
        </button>
      </div>
      <div className="phases">
        {phases.map((name, i) => (
          <button
            className="panel"
            key={name}
            aria-pressed={phase === i}
            onClick={() => changeWeek(4 * i + 1)}
          >
            <span>
              第 {i * 4 + 1}–{i * 4 + 4} 周
            </span>
            <h3>{name}期</h3>
            <p>{phaseText[i]}</p>
          </button>
        ))}
      </div>
      <section>
        <Heading
          action={
            <div className="week-controls">
              <button
                aria-label="上一周"
                className="icon-button"
                disabled={week === 1}
                onClick={() => changeWeek(week - 1)}
              >
                <ChevronLeft />
              </button>
              <button onClick={() => changeWeek(weekFor(day))}>回到本周</button>
              <button
                aria-label="下一周"
                className="icon-button"
                disabled={week === 12}
                onClick={() => changeWeek(week + 1)}
              >
                <ChevronRight />
              </button>
            </div>
          }
        >
          第 {week} 周
        </Heading>
        <WeekStrip week={week} day={day} selected={day} data={data} choose={choose} />
        <p className="summary">
          已完成 {done} / 6 节 · 计划共 {workouts.reduce((n, w) => n + (w.rest ? 0 : minutes(w)), 0)} 分钟 ·{' '}
          {data.easy ? '轻松模式' : levels[phase]}
        </p>
      </section>
      <section>
        <Heading>训练建议</Heading>
        <div className="note panel">
          <h3>先把动作做稳</h3>
          <p>
            每周前三周逐步延长发力时间，第四周适当减量。若呼吸急促、动作变形，暂停或切换轻松模式。错过训练无需补练，可调整进度重练一周。
          </p>
          <h3>把训练放进日常</h3>
          <p>
            这套短课是起点。可以在精力充足的日子快走，逐渐向每周至少 150 分钟中等强度有氧活动靠近，每周至少 2
            天锻炼主要肌群。
          </p>
          <h3>腹部线条因人而异</h3>
          <p>
            核心训练有助于增强腹肌，无法只减少腹部的脂肪。线条清晰度也受整体体脂等因素影响，12
            周是训练周期。结合<a href="#food">均衡饮食</a>和充足休息，留意力量和腰围的长期变化。
          </p>
          <p className="advice">
            <Info size={17} />
            {safety}
          </p>
          <div className="refs">
            <a
              href="https://iris.who.int/bitstream/handle/10665/336656/9789240015128-eng.pdf#page=42"
              target="_blank"
              rel="noreferrer"
            >
              世界卫生组织身体活动指南 <ArrowUpRight />
            </a>
            <a
              href="https://www.mayoclinic.org/healthy-lifestyle/mens-health/in-depth/belly-fat/art-20045685"
              target="_blank"
              rel="noreferrer"
            >
              梅奥诊所 · 男性腹部脂肪 <ArrowUpRight />
            </a>
          </div>
        </div>
      </section>
      {adjusting && (
        <Modal label="调整进度" close={() => setAdjusting(false)}>
          <h2>调整进度</h2>
          <p className="form-desc">选择今天要练的计划日，明天将自动进入下一天。已有训练记录会保留。</p>
          <label className="field">
            当前计划日
            <select value={chosen} onChange={(e) => setChosen(Number(e.target.value))}>
              {Array.from({ length: 84 }, (_, i) => (
                <option key={i} value={i + 1}>
                  第 {weekFor(i + 1)} 周 · DAY {pad(i + 1)} · {sessionFor(i + 1).name}
                </option>
              ))}
            </select>
          </label>
          <button
            className="primary wide"
            onClick={() => {
              setDay(chosen)
              changeWeek(weekFor(chosen))
              setAdjusting(false)
            }}
          >
            保存进度
          </button>
        </Modal>
      )}
    </>
  )
}

const meals = [
  [
    '早餐',
    '燕麦牛奶、鸡蛋、小番茄',
    '用牛奶煮燕麦，配水煮蛋和一把小番茄。没时间煮时可以把燕麦换成全麦面包。',
  ],
  [
    '午餐',
    '杂粮饭、香煎鸡胸、西兰花',
    '杂粮饭搭配少油煎熟的鸡胸肉和焯熟的西兰花。也可以用鱼或豆腐替换鸡肉。',
  ],
  ['晚餐', '蒸红薯、清蒸鲈鱼、炒青菜', '用红薯作主食，鲈鱼加姜葱蒸熟，配一盘少油快炒的深绿叶菜。'],
]
export function Nutrition() {
  return (
    <>
      <section className="hero nutrition">
        <img className="hero-image" src={imageUrl('meal')} alt="糙米、鸡胸肉、西兰花和番茄组成的一餐" />
        <div className="hero-content">
          <div className="hero-kicker">
            <Utensils size={18} />
            饮食指南
          </div>
          <h1>练腹，也要吃好</h1>
          <p>
            给每餐搭配主食、蔬菜和蛋白质。
            <br />
            从熟悉的家常菜开始，做能长期坚持的调整。
          </p>
        </div>
      </section>
      <section>
        <Heading>一日三餐示例</Heading>
        <div className="phases">
          {meals.map(([label, title, text]) => (
            <article className="panel" key={label}>
              <span className="green">{label}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <p className="summary">
          请按活动量、饥饿感和健康状况调整份量。有特殊饮食需求时，咨询医生或注册营养师。
        </p>
      </section>
      <section>
        <Heading>饮食习惯</Heading>
        <div className="note panel">
          <h3>食材经常换</h3>
          <p>粗细粮搭配，每餐安排蔬菜，每天吃新鲜水果。在鱼、蛋、禽、瘦肉、奶和豆制品之间轮换。</p>
          <h3>留意油、盐和糖</h3>
          <p>多用蒸、煮、炖，调味先用葱、姜和香料。少喝含糖饮料和酒，白天主动喝水。</p>
          <h3>记录长期变化</h3>
          <p>
            如果目标包括减脂，可以先减少高能量零食，逐步增加日常活动。用<a href="#progress">体重和腰围记录</a>
            观察趋势，避免过度节食。
          </p>
          <div className="refs">
            <a
              href="https://wjw.beijing.gov.cn/xwzx_20031/xwfb/202610/t20261021_4913349.html"
              rel="noreferrer"
              target="_blank"
            >
              《中国居民膳食指南（2022）》核心准则 <ArrowUpRight />
            </a>
          </div>
        </div>
      </section>
    </>
  )
}

export function Settings({
  data,
  close,
  save,
}: {
  data: UserData
  close: () => void
  save: (v: Partial<UserData>) => void
}) {
  const [name, setName] = useState(data.nickname)
  const [easy, setEasy] = useState(data.easy)
  const [sound, setSound] = useState(data.sound)
  return (
    <Modal label="训练设置" close={close}>
      <h2>训练设置</h2>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          save({ nickname: name.trim() || '训练者', easy, sound })
          close()
        }}
      >
        <label className="field">
          昵称
          <input value={name} onChange={(e) => setName(e.target.value)} maxLength={14} placeholder="训练者" />
        </label>
        <EasyToggle easy={easy} change={setEasy} />
        <label className="switch-row">
          <span>
            <strong>语音提示</strong>
            <small>使用浏览器的中文语音朗读动作</small>
          </span>
          <input type="checkbox" role="switch" checked={sound} onChange={(e) => setSound(e.target.checked)} />
        </label>
        <p className="advice">训练记录、收藏和身体数据仅保存在当前浏览器。清理网站数据会同时清除这些记录。</p>
        <button className="primary wide" type="submit">
          保存设置
        </button>
      </form>
    </Modal>
  )
}

export function MeasureForm({
  measures,
  close,
  save,
}: {
  measures: Measure[]
  close: () => void
  save: (v: Measure[]) => void
}) {
  const [date, setDate] = useState(localDate)
  const existing = measures.find((m) => m.date === date)
  const [error, setError] = useState('')
  return (
    <Modal label="记录身体数据" close={close}>
      <h2>记录身体数据</h2>
      <p className="form-desc">尽量在每天相同的时间测量。任选一项填写，同一天的数据可更新。</p>
      <form
        key={date}
        onSubmit={(e) => {
          e.preventDefault()
          const fields = new FormData(e.currentTarget)
          const weight = Number(fields.get('weight')) || undefined
          const waist = Number(fields.get('waist')) || undefined
          if (!weight && !waist) {
            setError('请至少填写一项身体数据。')
            return
          }
          save(
            [{ date, weight, waist }, ...measures.filter((m) => m.date !== date)].sort((a, b) =>
              b.date.localeCompare(a.date),
            ),
          )
          close()
        }}
      >
        <label className="field">
          记录日期
          <input
            type="date"
            required
            min="1900-01-01"
            max={localDate()}
            value={date}
            onChange={(e) => {
              setDate(e.target.value)
              setError('')
            }}
          />
        </label>
        <label className="field">
          体重 (kg)
          <input
            name="weight"
            type="number"
            step=".1"
            inputMode="decimal"
            min="1"
            max="600"
            defaultValue={existing?.weight}
            placeholder="输入体重"
          />
        </label>
        <label className="field">
          腰围 (cm)
          <input
            name="waist"
            type="number"
            step=".1"
            inputMode="decimal"
            min="1"
            max="500"
            defaultValue={existing?.waist}
            placeholder="输入腰围"
          />
        </label>
        {error && <p role="alert">{error}</p>}
        <button type="submit" className="primary wide">
          {existing ? '更新记录' : '保存记录'}
        </button>
      </form>
    </Modal>
  )
}

function duration(seconds: number) {
  const m = Math.floor(seconds / 60),
    s = seconds % 60
  return [m ? m + ' 分钟' : '', s ? s + ' 秒' : ''].filter(Boolean).join(' ') || '0 分钟'
}

function Trend({ items, metric }: { items: Measure[]; metric: 'weight' | 'waist' }) {
  const values = items
    .flatMap((item) => (item[metric] ? [item[metric]!] : []))
    .slice(0, 10)
    .reverse()
  const unit = metric === 'weight' ? 'kg' : 'cm'
  const min = Math.min(...values),
    max = Math.max(...values)
  const change = values.at(-1)! - values[0]
  return (
    <div className="trend">
      <span>{metric === 'weight' ? '体重' : '腰围'}</span>
      <div>
        <strong>{values.at(-1) ?? '—'}</strong> {unit}
      </div>
      {values.length > 1 ? (
        <>
          <small>
            {change === 0 ? (
              '无变化'
            ) : (
              <>
                {change > 0 ? <ArrowUpRight size={17} /> : <ArrowDownRight size={17} />}
                {Math.abs(change).toFixed(1)} {unit}
              </>
            )}{' '}
            · 最近 {values.length} 次
          </small>
          <svg viewBox="0 0 210 52" className="chart" role="img" aria-label={values.join('、') + unit}>
            <polyline
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinejoin="round"
              points={values
                .map(
                  (v, i) =>
                    6 +
                    (i * 198) / (values.length - 1) +
                    ',' +
                    (max === min ? 26 : 46 - (40 * (v - min)) / (max - min)),
                )
                .join(' ')}
            />
            {values.map((v, i) => (
              <circle
                key={i}
                cx={6 + (i * 198) / (values.length - 1)}
                cy={max === min ? 26 : 46 - (40 * (v - min)) / (max - min)}
                r={3.5}
                fill="currentColor"
              >
                <title>
                  {v} {unit}
                </title>
              </circle>
            ))}
          </svg>
        </>
      ) : (
        <small>{values.length ? '再记录一次即可查看趋势' : '暂无记录'}</small>
      )}
    </div>
  )
}

function History({ items }: { items: Entry[] }) {
  const [all, setAll] = useState(false)
  if (!items.length)
    return (
      <div className="empty panel">
        <NotebookPen className="green" size={33} />
        <h3>还没有训练记录</h3>
        <p>完成一次跟练后，训练时长和完成情况会显示在这里。</p>
        <a className="primary" href="#home">
          去训练
        </a>
      </div>
    )
  return (
    <div className="panel records">
      {items.slice(0, all ? undefined : 5).map((item, i) => (
        <div key={i}>
          {item.full ? <CircleCheck className="green" size={21} /> : <BadgeCheck size={21} />}
          <div>
            <h3>{item.title}</h3>
            <p>
              {item.date} · {item.full ? '已完成' : '部分完成'}
              {item.easy ? ' · 轻松模式' : ''}
            </p>
          </div>
          <strong>{duration(item.seconds)}</strong>
        </div>
      ))}
      {items.length > 5 && (
        <button className="more" onClick={() => setAll(!all)}>
          {all ? '收起' : '查看全部记录'}
        </button>
      )}
    </div>
  )
}
export function Progress({ data, record }: { data: UserData; record: () => void }) {
  const { history, measures } = data
  const days = new Set(history.map((h) => h.date)).size
  const total = history.reduce((s, h) => s + h.seconds, 0)
  const done = new Set(
    history
      .filter((h) => h.full && h.id.startsWith('day-') && Number(h.id.slice(4)) % 7 !== 0)
      .map((h) => h.id),
  ).size
  const week = Array.from({ length: 7 }, (_, i) => dateFrom(localDate(), i - 6))
  const [show, setShow] = useState(false)
  return (
    <>
      <PageTitle title="我的进度" sub="训练和身体数据只保存在当前浏览器中。" />
      <div className="panel stats">
        <div>
          <span>累计训练</span>
          <strong>{days} 天</strong>
        </div>
        <div>
          <span>跟练时长</span>
          <strong>{duration(total)}</strong>
        </div>
        <div>
          <span>计划完成</span>
          <strong>{done} / 72 节</strong>
        </div>
        <div className="recent">
          <span>最近七天</span>
          <div>
            {week.map((d) => (
              <div key={d} title={d}>
                {history.some((h) => h.date === d) ? <Check className="green" size={20} /> : <i />}
                <small>{d === localDate() ? '今' : d.slice(-2)}</small>
              </div>
            ))}
          </div>
        </div>
      </div>
      <section>
        <Heading
          action={
            <button className="more green" onClick={record}>
              <Plus size={19} />
              记录数据
            </button>
          }
        >
          身体变化
        </Heading>
        <div className="panel metrics">
          <Trend items={measures} metric="weight" />
          <Trend items={measures} metric="waist" />
        </div>
        {measures.length > 0 && (
          <>
            <button className="more" onClick={() => setShow(!show)}>
              {show ? '收起记录' : '查看身体记录'}
              <ChevronRight size={17} />
            </button>
            {show && (
              <div className="panel records">
                {measures.map((item) => (
                  <div key={item.date}>
                    <span>{item.date}</span>
                    <span>{item.weight ?? '—'} kg</span>
                    <span>{item.waist ?? '—'} cm</span>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </section>
      <section>
        <Heading>训练记录</Heading>
        <History items={history} />
      </section>
    </>
  )
}
