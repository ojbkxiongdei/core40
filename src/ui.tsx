import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  BicepsFlexed,
  BookOpen,
  Bookmark,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronRight,
  CircleCheck,
  CircleUserRound,
  Clock3,
  Coffee,
  Dumbbell,
  ExternalLink,
  Flame,
  LayoutGrid,
  House,
  Leaf,
  ListVideo,
  Play,
  Salad,
  Settings2,
  TrendingUp,
  X,
  Zap,
} from 'lucide-react'
import {
  courses,
  dayGap,
  imageUrl,
  levels,
  localDate,
  minutes,
  pad,
  sessionFor,
  weekDays,
  weekFor,
  type UserData,
  type Workout,
} from './training.ts'

export const nav = [
  ['home', '训练首页', House],
  ['plan', '训练计划', CalendarDays],
  ['moves', '动作库', BookOpen],
  ['food', '饮食指南', Salad],
  ['progress', '我的进度', TrendingUp],
] as const

export function Logo() {
  return (
    <a className="brand" href="#home" aria-label="CORE40 训练首页">
      <svg viewBox="0 0 46 36" aria-hidden="true">
        <path d="M17 2h10L11 34H1zm14 0h12L27 34H15zm6 20 6 12H31z" />
      </svg>
      <span>
        CORE<b>40</b>
      </span>
    </a>
  )
}

const relatedSites = [
  ['健身训练（本站）', 'https://ojbkxiongdei.github.io/core40/#home'],
  ['生活安全', 'https://ojbkxiongdei.github.io/safe-life/#top'],
  ['小说创作台', 'https://ojbkxiongdei.github.io/moyu-writer/'],
  ['AWS 与 SRE 实战教学与服务', 'https://ojbkxiongdei.github.io/cloudops-lab/'],
  ['安全漏洞', 'https://ojbkxiongdei.github.io/vulnscope/'],
]

export function RelatedSites({ close }: { close: () => void }) {
  return (
    <Modal label="关联网站" close={close} className="sites">
      <h2>关联网站</h2>
      <div className="site-list">
        {relatedSites.map(([label, url]) => (
          <a key={url} href={url} target="_blank" rel="noopener noreferrer">
            {label}
            <ExternalLink size={17} aria-hidden="true" />
          </a>
        ))}
      </div>
    </Modal>
  )
}

export function Header({ page, data, settings, sites }: {
  page: string
  data: UserData
  settings: () => void
  sites: () => void
}) {
  const [open, setOpen] = useState(false)
  const menu = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const outside = (e: Event) => {
      if (!menu.current?.contains(e.target as Node)) setOpen(false)
    }
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    document.addEventListener('keydown', key)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
      document.removeEventListener('keydown', key)
    }
  }, [open])
  return (
    <header className="header">
      <div className="wrap header-inner">
        <Logo />
        <nav aria-label="主导航">
          {nav.map(([key, title, Icon]) => (
            <a key={key} href={'#' + key} aria-current={page === key ? 'page' : undefined}>
              <Icon size={21} />
              {title}
            </a>
          ))}
        </nav>
        <div className="actions">
          <button className="sites-button" onClick={sites} aria-label="关联网站" title="关联网站" aria-haspopup="dialog">
            <LayoutGrid size={20} />
            <span>关联网站</span>
          </button>
          <a
            className={'icon-button header-save' + (page === 'saved' ? ' active' : '')}
            href="#saved"
            title="我的收藏"
            aria-label="我的收藏"
          >
            <Bookmark size={21} strokeWidth={1.9} />
            {data.saved.length > 0 && <i />}
          </a>
          <span className="divider" />
          <div ref={menu} className="profile">
            <button onClick={() => setOpen(!open)} aria-label="个人菜单" aria-expanded={open}>
              <img className="avatar" width="38" height="38" alt="" src={imageUrl('avatar')} />
              <ChevronDown size={16} />
            </button>
            {open && (
              <div className="menu panel" onClick={() => setOpen(false)}>
                <strong>
                  <CircleUserRound />
                  {data.nickname}
                </strong>
                <a href="#progress">
                  <TrendingUp />
                  我的进度
                </a>
                <a href="#saved">
                  <Bookmark />
                  我的收藏
                </a>
                <button onClick={settings}>
                  <Settings2 />
                  训练设置
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

export function Heading({
  children,
  extra,
  action,
}: {
  children: ReactNode
  extra?: ReactNode
  action?: ReactNode
}) {
  return (
    <div className="section-head">
      <div>
        <h2>{children}</h2>
        {extra}
      </div>
      {action}
    </div>
  )
}

export function More({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className="more" href={href}>
      {children}
      <ChevronRight size={17} />
    </a>
  )
}

export function Modal({
  label,
  children,
  close,
  className = '',
}: {
  label: string
  children: ReactNode
  close: () => void
  className?: string
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const modal = ref.current!
    modal.showModal()
    return () => modal.close()
  }, [])
  return (
    <dialog
      ref={ref}
      aria-label={label}
      className={className}
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
    >
      <div className="modal-inner">
        <button className="icon-button close" onClick={close} aria-label="关闭">
          <X size={21} />
        </button>
        {children}
      </div>
    </dialog>
  )
}

export function PageTitle({ title, sub, back }: { title: string; sub?: string; back?: boolean }) {
  return (
    <div className="page-title">
      {back && (
        <a className="icon-button" href="#home" aria-label="返回首页">
          <ArrowLeft />
        </a>
      )}
      <div>
        <h1>{title}</h1>
        {sub && <p>{sub}</p>}
      </div>
    </div>
  )
}

export function Level({ level }: { level: number }) {
  return (
    <span className="level">
      <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        {[0, 1, 2].map((n) => (
          <rect
            key={n}
            x={2 + n * 6}
            y={12 - n * 5}
            width="3.6"
            height={6 + n * 5}
            rx="1"
            opacity={level >= n ? 1 : 0.35}
          />
        ))}
      </svg>
      {levels[level]}
    </span>
  )
}

export function Meta({ workout: w, easy }: { workout: Workout; easy: boolean }) {
  return (
    <div className="meta">
      <span>
        <Clock3 size={19} />
        {minutes(w)} 分钟
      </span>
      <i />
      <Level level={easy ? 0 : w.level} />
      <i />
      <span>
        <Dumbbell size={20} />
        无器械
      </span>
    </div>
  )
}

export function StartButton({ onClick, label = '开始训练' }: { onClick: () => void; label?: string }) {
  return (
    <button className="primary" onClick={onClick}>
      <Play size={19} fill="currentColor" />
      {label}
    </button>
  )
}

const dailyIcons = [BicepsFlexed, Flame, Dumbbell, Leaf, Zap, Activity, Coffee]

export function WeekStrip({
  week,
  day,
  selected,
  data,
  choose,
}: {
  week: number
  day: number
  selected?: number
  data: UserData
  choose: (w: Workout) => void
}) {
  const strip = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = strip.current!
    const active = el.querySelector<HTMLElement>('.day-card[aria-pressed=true],.day-card[aria-current=date]')
    el.scrollLeft = active ? active.offsetLeft - (el.clientWidth - active.offsetWidth) / 2 : 0
  }, [week, selected])
  return (
    <div className="week-grid" ref={strip}>
      {weekDays(week).map((d, i) => {
        const w = sessionFor(d)
        const done = data.history.some((h) => h.id === w.id && h.full)
        const Icon = done ? CircleCheck : dailyIcons[i]
        return (
          <button
            className="day-card"
            key={d}
            aria-current={d === day ? 'date' : undefined}
            aria-pressed={selected === d}
            onClick={() => choose(w)}
          >
            <span className="day-label">
              DAY {pad(d)}
              <Icon size={21} strokeWidth={2} />
            </span>
            <strong>{w.name}</strong>
            <span className="duration">{done ? '已完成' : w.rest ? '充分恢复' : minutes(w) + ' 分钟'}</span>
          </button>
        )
      })}
    </div>
  )
}

export type CourseProps = { saved: string[]; toggle: (w: Workout) => void; details: (w: Workout) => void }
export function CourseGrid({ items, saved, toggle, details }: CourseProps & { items: Workout[] }) {
  return (
    <div className="course-grid">
      {items.map((w) => {
        const checked = saved.includes(w.id)
        return (
          <article className="course-card" key={w.id}>
            <button onClick={() => details(w)} className="course-link">
              <div className="course-cover">
                <img alt="" width="828" height="462" loading="lazy" src={imageUrl(w.photo)} />
                <span>
                  <Play size={12} fill="currentColor" />
                  {minutes(w)} 分钟
                </span>
              </div>
              <h3>{w.title}</h3>
              <div className="sub-meta">
                <Level level={w.level} />
                <i />
                {w.category}
              </div>
            </button>
            <button
              className="icon-button save-button"
              aria-label={(checked ? '取消收藏' : '收藏') + w.title}
              aria-pressed={checked}
              onClick={() => toggle(w)}
            >
              <Bookmark size={18} fill={checked ? 'currentColor' : 'none'} />
            </button>
          </article>
        )
      })}
    </div>
  )
}

export function Home({
  day,
  data,
  start,
  ...grid
}: CourseProps & { day: number; data: UserData; start: (w: Workout) => void }) {
  const [selected, setSelected] = useState(day)
  const w = sessionFor(selected)
  const today = day === selected
  const ended = dayGap(data.first, localDate()) >= 84
  const completed = data.history.some((h) => h.id === w.id && h.full)
  return (
    <>
      <section className={'hero' + (w.photo === 'hero' ? '' : ' alternate')}>
        <img key={w.photo} className="hero-image" fetchPriority="high" src={imageUrl(w.photo)} alt="" />
        <div className="hero-content">
          <div className="hero-kicker">
            <span>
              <Zap fill="currentColor" size={16} />
              {today ? (ended ? '本轮结束' : '今日训练') : '训练预览'}
            </span>
            <b>DAY {pad(selected)}</b>
          </div>
          <h1>{today && ended ? '回顾这 12 周' : w.title}</h1>
          {today && ended ? (
            <p>查看训练记录，或到训练计划里调整进度，选择想重练的一天。</p>
          ) : w.rest ? (
            <p>给肌肉一些恢复时间，今天可以选做轻松伸展。</p>
          ) : (
            <Meta workout={w} easy={data.easy} />
          )}
          <div className="hero-buttons">
            {today && ended ? (
              <>
                <a className="primary" href="#progress">
                  我的进度
                </a>
                <a className="secondary" href="#plan">
                  训练计划
                </a>
              </>
            ) : (
              <>
                <StartButton
                  onClick={() => start(w)}
                  label={completed ? '再练一次' : w.rest ? '放松跟练' : '开始训练'}
                />
                <button className="secondary" onClick={() => grid.details(w)}>
                  <ListVideo size={21} />
                  训练详情
                </button>
              </>
            )}
          </div>
        </div>
        {completed && (
          <span className="complete-tag">
            <Check size={17} />
            已完成
          </span>
        )}
        {!today && (
          <button className="return-today" onClick={() => setSelected(day)}>
            回到今天
            <ArrowRight size={16} />
          </button>
        )}
      </section>
      <section>
        <Heading
          extra={
            <span className="week-caption">
              <span>六块腹肌养成</span>
              <i />第 {weekFor(day)} / 12 周
            </span>
          }
          action={<More href="#plan">完整计划</More>}
        >
          本周计划
        </Heading>
        <WeekStrip
          week={weekFor(day)}
          day={day}
          selected={selected}
          data={data}
          choose={(workout) => {
            setSelected(workout.day!)
            if (window.scrollY > 115) window.scrollTo({ top: 0, behavior: 'instant' })
          }}
        />
      </section>
      <section>
        <Heading action={<More href="#courses">全部课程</More>}>精选课程</Heading>
        <CourseGrid items={courses.slice(0, 4)} {...grid} />
      </section>
    </>
  )
}
