import { useEffect, useState } from 'react'
import { Header, Home, nav, RelatedSites } from './ui'
import { Courses, MeasureForm, Moves, Nutrition, Plan, Progress, Settings } from './Sections'
import { MoveDetail, Player, WorkoutDetail } from './Workout'
import {
  dateFrom,
  newData,
  localDate,
  planDay,
  singleMove,
  type Move,
  type UserData,
  type Workout,
} from './training.ts'
import './sections.css'

type Popup =
  | { kind: 'settings' | 'measure' | 'sites' }
  | { kind: 'move'; move: Move }
  | { kind: 'details'; workout: Workout }
  | { kind: 'play'; workout: Workout; easy: boolean }
const route = () => {
  const hash = location.hash.slice(1)
  return nav.some(([k]) => k === hash) || hash === 'courses' || hash === 'saved' ? hash : 'home'
}

const key = 'core40:v1'
function read(): UserData {
  try {
    const data = localStorage.getItem(key)
    if (data) return { ...newData(), ...JSON.parse(data) }
  } catch {
    /* 私密浏览下可能无法访问存储。 */
  }
  return newData()
}

export default function App() {
  const [data, setData] = useState(read)
  const [page, setPage] = useState(route)
  const [popup, show] = useState<Popup>()
  const [today, setToday] = useState(localDate)
  const [failed, setFailed] = useState(false)
  const day = planDay(data.first, today)
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(data))
      setFailed(false)
    } catch {
      setFailed(true)
    }
  }, [data])
  useEffect(() => {
    const update = () => {
      setPage(route())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', update)
    const timer = setInterval(() => setToday(localDate()), 30000)
    return () => {
      window.removeEventListener('hashchange', update)
      clearInterval(timer)
    }
  }, [])
  const toggle = (w: Workout) =>
    setData((prev) => ({
      ...prev,
      saved: prev.saved.includes(w.id) ? prev.saved.filter((id) => id !== w.id) : [...prev.saved, w.id],
    }))
  const close = () => show(undefined)
  const start = (workout: Workout, easy = data.easy) => show({ kind: 'play', workout, easy })
  const change = (patch: Partial<UserData>) => setData((d) => ({ ...d, ...patch }))
  const grid = {
    saved: data.saved,
    toggle,
    details: (workout: Workout) => show({ kind: 'details', workout }),
  }
  return (
    <>
      <Header
        data={data}
        page={page}
        settings={() => show({ kind: 'settings' })}
        sites={() => show({ kind: 'sites' })}
      />
      <main className="wrap">
        {failed && <p role="alert">浏览器存储不可用，刷新页面可能丢失记录。</p>}
        {page === 'home' && <Home key={today} data={data} day={day} start={start} {...grid} />}
        {page === 'plan' && (
          <Plan
            key={today}
            data={data}
            day={day}
            choose={grid.details}
            setDay={(n) => change({ first: dateFrom(today, 1 - n) })}
          />
        )}
        {page === 'moves' && <Moves choose={(move) => show({ kind: 'move', move })} />}
        {page === 'food' && <Nutrition />}
        {page === 'progress' && <Progress data={data} record={() => show({ kind: 'measure' })} />}
        {(page === 'courses' || page === 'saved') && (
          <Courses key={page} personal={page === 'saved'} {...grid} />
        )}
      </main>
      {popup?.kind === 'sites' && <RelatedSites close={close} />}
      {popup?.kind === 'settings' && <Settings data={data} close={close} save={change} />}
      {popup?.kind === 'measure' && (
        <MeasureForm measures={data.measures} close={close} save={(measures) => change({ measures })} />
      )}
      {popup?.kind === 'details' && (
        <WorkoutDetail
          workout={popup.workout}
          easy={data.easy}
          close={close}
          start={(easy) => start(popup.workout, easy)}
        />
      )}
      {popup?.kind === 'move' && (
        <MoveDetail
          move={popup.move}
          close={close}
          easy={data.easy}
          start={() => start(singleMove(popup.move))}
        />
      )}
      {popup?.kind === 'play' && (
        <Player
          workout={popup.workout}
          easy={popup.easy}
          close={close}
          sound={data.sound}
          toggleSound={() => change({ sound: !data.sound })}
          save={(entry) => setData((d) => ({ ...d, history: [entry, ...d.history] }))}
          progress={() => {
            close()
            location.hash = 'progress'
          }}
        />
      )}
    </>
  )
}
