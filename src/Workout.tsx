import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowRight,
  Check,
  ChevronRight,
  CircleCheck,
  Info,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from 'lucide-react'
import {
  buildSteps,
  clock,
  imageUrl,
  localDate,
  moves,
  pad,
  safety,
  type Entry,
  type Move,
  type Workout,
} from './training.ts'
import { changeStep, initialTimer, prepare, tick } from './timer.ts'
import PoseArt from './Pose'
import { Meta, Modal, StartButton } from './ui'

type Options = { workout: Workout; easy: boolean; close: () => void }
export function EasyToggle({ easy, change }: { easy: boolean; change: (value: boolean) => void }) {
  return (
    <label className="switch-row">
      <span>
        <strong>轻松模式</strong>
        <small>每组练 20 秒，多留时间休息</small>
      </span>
      <input type="checkbox" role="switch" checked={easy} onChange={(e) => change(e.target.checked)} />
    </label>
  )
}

function Pointers({ move }: { move: Move }) {
  return (
    <ol className="pointers">
      {moves[move].slice(2, 5).map((text, i) => (
        <li key={i}>{text}</li>
      ))}
    </ol>
  )
}

export function MoveDetail({
  move,
  start,
  close,
  easy,
}: {
  move: Move
  start: () => void
  close: () => void
  easy: boolean
}) {
  const [name, category] = moves[move]
  return (
    <Modal label={name} close={close} className="move-detail">
      <div className="move-demo">
        <PoseArt move={move} animate />
      </div>
      <small className="green">{category} · 动作示范</small>
      <h2>{name}</h2>
      <Pointers move={move} />
      <p className="advice">请先充分热身，量力而行，出现不适立即停止。</p>
      <StartButton label={'跟练 ' + (easy ? 20 : 30) + ' 秒'} onClick={start} />
    </Modal>
  )
}

export function WorkoutDetail({
  workout: w,
  easy: initial,
  close,
  start,
}: Options & { start: (easy: boolean) => void }) {
  const [easy, setEasy] = useState(initial)
  const [more, setMore] = useState<number>()
  const rows = buildSteps(w, easy).filter((s) => s.stage !== '间歇' && (!s.round || s.round === 1))
  return (
    <Modal label={w.title + '详情'} className="details" close={close}>
      <div className="cover-title">
        <img src={imageUrl(w.photo)} alt="" />
        <h2>{w.title}</h2>
        <Meta workout={w} easy={easy} />
      </div>
      <p>{w.desc}</p>
      <EasyToggle easy={easy} change={setEasy} />
      <h3>动作安排</h3>
      <div className="exercise-list">
        {rows.map((s, i) => (
          <div key={i}>
            {s.stage !== rows[i - 1]?.stage && (
              <h4>
                {s.stage}
                {s.round ? ' · ' + w.rounds + ' 轮，每组后休息 ' + (60 - s.seconds) + ' 秒' : ''}
              </h4>
            )}
            <button
              aria-expanded={more === i}
              onClick={(event) => {
                const row = event.currentTarget
                if (more !== i) requestAnimationFrame(() => row.scrollIntoView({ block: 'center' }))
                setMore(more === i ? undefined : i)
              }}
            >
              <PoseArt move={s.move} animate={i === more} />
              <strong>{moves[s.move][0]}</strong>
              <span>{s.seconds} 秒</span>
              <ChevronRight size={16} />
            </button>
            {i === more && <Pointers move={s.move} />}
          </div>
        ))}
      </div>
      <p className="advice">
        <Info size={16} />
        {safety}
      </p>
      <div className="detail-bottom">
        <button className="secondary" onClick={close}>
          返回
        </button>
        <StartButton onClick={() => start(easy)} />
      </div>
    </Modal>
  )
}

type PlayerProps = Options & {
  sound: boolean
  toggleSound: () => void
  save: (entry: Entry) => void
  progress: () => void
}

export function Player({ workout: w, easy, sound, toggleSound, close, save, progress }: PlayerProps) {
  const steps = useMemo(() => buildSteps(w, easy), [w, easy])
  const [timer, setTimer] = useState(() => initialTimer(Date.now()))
  const [exiting, setExiting] = useState(false)
  const [stopped, setStopped] = useState(false)
  const { index, elapsed, paused } = timer
  const finished = index >= steps.length || stopped
  const complete = finished && !timer.skipped && !stopped
  const seconds = Math.floor(timer.active / 1000)
  const prep = index === -1
  const current = steps[Math.max(0, index)] ?? steps[steps.length - 1]
  const rest = current.stage === '间歇'
  const next = steps[index + 1]
  const move = rest && next ? next.move : current.move
  const [name, , setup, cue, tip] = moves[move]
  const remaining = Math.ceil((prep ? prepare : current.seconds) - elapsed / 1000)
  const talk = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window
  const saved = useRef(false)

  useEffect(() => {
    if (finished || paused) return
    const id = setInterval(() => setTimer((t) => tick(t, steps, Date.now())), 150)
    const hide = () => {
      if (document.hidden) setTimer((t) => ({ ...tick(t, steps, Date.now()), paused: true }))
    }
    document.addEventListener('visibilitychange', hide)
    return () => {
      clearInterval(id)
      document.removeEventListener('visibilitychange', hide)
    }
  }, [finished, paused, steps])

  useEffect(() => {
    if (!finished || saved.current || seconds === 0) return
    saved.current = true
    save({ date: localDate(), title: w.title, seconds, id: w.id, full: complete, easy })
  }, [finished, seconds, save, w, complete, easy])

  useEffect(() => {
    if (!sound || !talk || paused || finished) return
    const say = prep
      ? '准备开始，' + name + '。' + setup
      : rest
        ? '休息' + current.seconds + '秒。下一个动作，' + name
        : name + '。' + cue
    const message = new SpeechSynthesisUtterance(say)
    message.lang = 'zh-CN'
    speechSynthesis.speak(message)
    return () => speechSynthesis.cancel()
  }, [index, sound, talk, paused, finished, name, setup, cue, current, prep, rest])

  useEffect(() => {
    if (!('wakeLock' in navigator) || paused || finished) return
    let disposed = false
    let lock: WakeLockSentinel | undefined
    navigator.wakeLock
      .request('screen')
      .then((l) => {
        if (disposed) void l.release()
        else lock = l
      })
      .catch(() => {})
    return () => {
      disposed = true
      void lock?.release()
    }
  }, [paused, finished])

  function pause(value: boolean) {
    const now = Date.now()
    setTimer((t) => ({ ...tick(t, steps, now), paused: value, stamp: now }))
  }
  function skip(dir: number) {
    setTimer((t) => changeStep(t, steps, dir, Date.now()))
  }
  function exit() {
    if (finished || prep) {
      close()
      return
    }
    if (exiting) {
      setExiting(false)
      return
    }
    pause(true)
    setExiting(true)
  }

  return (
    <Modal label="计时跟练" className="player" close={exit}>
      <div className="player-head">
        {w.title}
        {!finished && talk && (
          <button
            className="icon-button"
            aria-label={sound ? '关闭语音' : '打开语音'}
            aria-pressed={sound}
            onClick={toggleSound}
          >
            {sound ? <Volume2 size={20} /> : <VolumeX size={20} />}
          </button>
        )}
      </div>
      {finished ? (
        <div className="end">
          <CircleCheck size={68} className="green" strokeWidth={1.6} />
          <h2>{complete ? '训练完成！' : '本次训练已结束'}</h2>
          <p>
            {seconds
              ? '已记录 ' + clock(seconds) + ' · ' + (complete ? '全部完成' : '部分完成')
              : '本次没有计入训练时长'}
          </p>
          <p>慢慢调整呼吸，适量补水。</p>
          {seconds > 0 && (
            <button className="primary" onClick={progress}>
              查看进度
              <ArrowRight size={19} />
            </button>
          )}
          <button className="secondary" onClick={close}>
            返回
          </button>
        </div>
      ) : exiting ? (
        <div className="end">
          <h2>提前结束训练？</h2>
          <p>
            {seconds
              ? '将保留 ' + clock(seconds) + ' 的跟练记录，标为部分完成。'
              : '本次训练未满 1 秒，不会生成记录。'}
          </p>
          <button
            className="primary"
            onClick={() => {
              setExiting(false)
              pause(false)
            }}
          >
            <Play size={16} fill="currentColor" />
            继续训练
          </button>
          <button
            className="secondary"
            onClick={() => {
              setStopped(true)
              setExiting(false)
            }}
          >
            结束训练
          </button>
        </div>
      ) : (
        <>
          <div className="player-track">
            {steps.map((s, i) => (
              <span key={i} style={{ flex: s.seconds }}>
                <i
                  style={{
                    transform:
                      'scaleX(' + (i < index ? 1 : i === index ? elapsed / 1000 / s.seconds : 0) + ')',
                  }}
                />
              </span>
            ))}
          </div>
          <div className="player-info">
            <b>
              {paused ? '已暂停' : prep ? '准备开始' : current.stage}
              {!prep && current.round ? ' · 第 ' + current.round + ' / ' + w.rounds + ' 轮' : ''}
            </b>
            <span>
              {prep ? (easy ? '轻松模式' : '标准模式') : pad(index + 1) + ' / ' + pad(steps.length)}
            </span>
          </div>
          <div className="player-body">
            <PoseArt key={index} move={move} animate={!paused} />
            <div>
              <h2 aria-live="polite">{rest ? '休息一下' : name}</h2>
              <div className="countdown">{clock(remaining)}</div>
              {rest && <strong>下一项 · {name}</strong>}
            </div>
          </div>
          <div className="cue">
            <strong>{prep || rest ? setup : cue}</strong>
            <p>{prep ? '请先充分热身。若有伤病或慢性病，先咨询医生。如有不适，立即停止。' : tip}</p>
          </div>
          <div className="controls">
            <button
              aria-label="上一步"
              className="icon-button"
              disabled={index <= 0}
              onClick={() => skip(-1)}
            >
              <SkipBack />
            </button>
            <button className="primary" onClick={() => pause(!paused)}>
              {paused ? (
                <>
                  <Play size={18} fill="currentColor" />
                  继续
                </>
              ) : (
                <>
                  <Pause size={18} fill="currentColor" />
                  暂停
                </>
              )}
            </button>
            <button
              aria-label={prep ? '跳过准备' : rest ? '跳过休息' : '跳过本步'}
              className="icon-button"
              onClick={() => skip(1)}
            >
              <SkipForward />
            </button>
          </div>
          {prep ? (
            <button
              className="jump"
              onClick={() => {
                skip(1)
                pause(false)
              }}
            >
              立即开始
              <ChevronRight size={17} />
            </button>
          ) : (
            <p className="up-next">
              {next ? (
                next.stage === '间歇' ? (
                  '接下来休息 ' + next.seconds + ' 秒'
                ) : (
                  '下一项 · ' + moves[next.move][0]
                )
              ) : (
                <>
                  <Check size={18} />
                  最后一项
                </>
              )}
            </p>
          )}
        </>
      )}
    </Modal>
  )
}
