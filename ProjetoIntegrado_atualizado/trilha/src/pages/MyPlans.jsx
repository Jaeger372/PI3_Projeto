import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import { ArrowRight, Trash } from '../components/Icons.jsx'
import { api } from '../api.js'
import { useToast } from '../components/Toast.jsx'

const LEVELS = ['todos', 'iniciante', 'intermédio', 'avançado']

export default function MyPlans() {
  const notify = useToast()
  const [plans, setPlans] = useState(null)
  const [query, setQuery] = useState('')
  const [level, setLevel] = useState('todos')

  function load() {
    api('/plans')
      .then((data) => setPlans(data.plans))
      .catch(() => setPlans([]))
  }

  useEffect(() => {
    load()
  }, [])

  async function remove(id) {
    if (!window.confirm('Apagar este plano?')) return
    try {
      await api(`/plans/${id}`, { method: 'DELETE' })
      notify('Plano apagado.', 'success')
      load()
    } catch (err) {
      notify(err.message, 'error')
    }
  }

  const filtered = useMemo(() => {
    if (!plans) return []
    const q = query.trim().toLowerCase()
    return plans.filter((p) => {
      const matchesQuery =
        !q || p.title.toLowerCase().includes(q) || (p.topic || '').toLowerCase().includes(q)
      const matchesLevel = level === 'todos' || p.level === level
      return matchesQuery && matchesLevel
    })
  }, [plans, query, level])

  const stats = useMemo(() => {
    if (!plans) return { total: 0, done: 0, days: 0 }
    let done = 0
    let days = 0
    for (const p of plans) {
      days += p.total_days
      done += (p.progress || []).length
    }
    return { total: plans.length, done, days }
  }, [plans])

  return (
    <>
      <Navbar />
      <main className="wrap">
        <div className="plan-head">
          <div>
            <span className="kicker">A tua biblioteca</span>
            <h1>Meus Planos</h1>
            <p>Todos os planos que criaste, do mais recente ao mais antigo.</p>
          </div>
          <Link to="/" className="btn-create">
            Criar plano <ArrowRight size={15} />
          </Link>
        </div>

        {plans && plans.length > 0 && (
          <>
            <div className="stats">
              <div className="stat">
                <span className="stat-num">{stats.total}</span>
                <span className="stat-label">Planos</span>
              </div>
              <div className="stat">
                <span className="stat-num">{stats.days}</span>
                <span className="stat-label">Dias planeados</span>
              </div>
              <div className="stat">
                <span className="stat-num">{stats.done}</span>
                <span className="stat-label">Dias concluídos</span>
              </div>
            </div>

            <div className="toolbar">
              <input
                className="search-input"
                type="search"
                placeholder="Procurar por tema…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <div className="toggle-row toolbar-levels">
                {LEVELS.map((l) => (
                  <button
                    key={l}
                    type="button"
                    className={`toggle ${level === l ? 'active' : ''}`}
                    onClick={() => setLevel(l)}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        <div className="explore-grid">
          {plans === null && <div className="empty">A carregar…</div>}

          {plans && plans.length === 0 && (
            <div className="empty">
              <p>Ainda não criaste nenhum plano.</p>
              <Link className="link" to="/">
                Criar o primeiro
              </Link>
            </div>
          )}

          {plans && plans.length > 0 && filtered.length === 0 && (
            <div className="empty">Nenhum plano corresponde à procura.</div>
          )}

          {filtered.map((p) => {
            const done = (p.progress || []).length
            const pct = p.total_days ? Math.round((done / p.total_days) * 100) : 0
            return (
              <article key={p.id} className="card explore-card">
                <span className="kicker">
                  {p.level} · {p.total_days} dias
                </span>
                <h2>{p.title}</h2>
                <p>{p.summary}</p>

                <div className="plan-progress">
                  <div className="plan-progress-bar">
                    <span style={{ width: `${pct}%` }} />
                  </div>
                  <span className="plan-progress-txt">
                    {done} de {p.total_days} dias · {pct}%
                  </span>
                </div>

                <div className="explore-actions">
                  <Link className="link" to={`/plano/${p.id}`}>
                    Abrir plano
                  </Link>
                  <button type="button" className="link-danger" onClick={() => remove(p.id)}>
                    <Trash /> Apagar
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      </main>
    </>
  )
}
