import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import DayPanel from '../components/DayPanel.jsx'
import { api } from '../api.js'
import { useToast } from '../components/Toast.jsx'

const RADIUS = 26
const CIRC = 2 * Math.PI * RADIUS

export default function Plan() {
  const { id } = useParams()
  const navigate = useNavigate()
  const notify = useToast()

  const [plan, setPlan] = useState(null)
  const [loading, setLoading] = useState(true)
  const [completed, setCompleted] = useState([])
  const [currentDay, setCurrentDay] = useState(1)

  useEffect(() => {
    let active = true
    setLoading(true)
    api(`/plans/${id}`)
      .then((data) => {
        if (!active) return
        setPlan(data)
        setCompleted(Array.isArray(data.progress) ? data.progress : [])
        setCurrentDay(1)
        setLoading(false)
      })
      .catch(() => {
        if (!active) return
        notify('Plano não encontrado.', 'error')
        navigate('/')
      })
    return () => {
      active = false
    }
  }, [id, navigate, notify])

  if (loading || !plan) {
    return (
      <>
        <Navbar />
        <main className="wrap loading">
          <div className="spinner" />
        </main>
      </>
    )
  }

  const total = plan.totalDays
  const day = plan.days.find((d) => d.day === currentDay) || plan.days[0]
  const pct = Math.round((completed.length / total) * 100)
  const offset = CIRC - (pct / 100) * CIRC

  function persist(next) {
    api(`/plans/${id}/progress`, {
      method: 'POST',
      body: JSON.stringify({ progress: next })
    }).catch(() => {})
  }

  function toggleDone() {
    const next = completed.includes(day.day)
      ? completed.filter((d) => d !== day.day)
      : [...completed, day.day]
    setCompleted(next)
    persist(next)
  }

  function go(dayNumber) {
    setCurrentDay(dayNumber)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <Navbar />
      <main className="wrap">
        <div className="plan-head">
          <div>
            <span className="kicker">
              {plan.topic} · {plan.level} · {total} dias
            </span>
            <h1>{plan.title}</h1>
            <p>{plan.summary}</p>
          </div>
          <div className="card progress-box">
            <svg className="progress-ring" width="60" height="60">
              <defs>
                <linearGradient id="ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#c1121f" />
                  <stop offset="100%" stopColor="#c9a45c" />
                </linearGradient>
              </defs>
              <circle cx="30" cy="30" r={RADIUS} stroke="rgba(201,164,92,0.16)" strokeWidth="4" fill="none" />
              <circle
                cx="30"
                cy="30"
                r={RADIUS}
                stroke="url(#ring-grad)"
                strokeWidth="4"
                fill="none"
                strokeLinecap="round"
                strokeDasharray={CIRC}
                strokeDashoffset={offset}
              />
            </svg>
            <div>
              <div className="pct">{pct}%</div>
              <div className="sub">
                {completed.length} de {total} dias
              </div>
            </div>
          </div>
        </div>

        <div className="layout">
          <aside className="card sidebar">
            <h2>Percurso</h2>
            <ol className="day-list">
              {plan.days.map((d) => {
                const isDone = completed.includes(d.day)
                const isActive = d.day === currentDay
                return (
                  <li key={d.day}>
                    <button
                      type="button"
                      className={`day-link ${isActive ? 'active' : ''}`}
                      onClick={() => go(d.day)}
                    >
                      <span className={`day-num ${isDone ? 'done' : ''} ${isActive ? 'active' : ''}`}>
                        {isDone ? '✓' : d.day}
                      </span>
                      <span className="txt">{d.title}</span>
                    </button>
                  </li>
                )
              })}
            </ol>
          </aside>

          <section className="panel">
            <DayPanel
              day={day}
              totalDays={total}
              done={completed.includes(day.day)}
              onToggleDone={toggleDone}
              onPrev={() => go(Math.max(1, currentDay - 1))}
              onNext={() => go(Math.min(total, currentDay + 1))}
            />
          </section>
        </div>
      </main>
    </>
  )
}
