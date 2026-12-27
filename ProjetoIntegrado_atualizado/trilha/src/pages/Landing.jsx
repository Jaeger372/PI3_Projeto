import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Loading from './Loading.jsx'
import { ArrowRight, BookOpen, CalendarDays, ListChecks } from '../components/Icons.jsx'
import { api } from '../api.js'
import { useToast } from '../components/Toast.jsx'

const SUGGESTIONS = [
  'React',
  'Python para análise de dados',
  'Cibersegurança',
  'Marketing Digital',
  'Node.js',
  'Web Design',
  'Programação Mobile',
  'SQL e Bases de Dados'
]

const DURATIONS = [3, 7, 14, 30]
const LEVELS = ['iniciante', 'intermédio', 'avançado']

export default function Landing() {
  const navigate = useNavigate()
  const notify = useToast()
  const [topic, setTopic] = useState('')
  const [days, setDays] = useState(7)
  const [level, setLevel] = useState('iniciante')
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault()
    const clean = topic.trim()
    if (clean.length < 2) {
      notify('Escreve o que queres aprender.', 'error')
      return
    }
    setBusy(true)
    const started = Date.now()
    try {
      const plan = await api('/plans', {
        method: 'POST',
        body: JSON.stringify({ topic: clean, days, level })
      })
      const elapsed = Date.now() - started
      if (elapsed < 1600) await new Promise((r) => setTimeout(r, 1600 - elapsed))
      navigate(`/plano/${plan.id}`)
    } catch (err) {
      notify(err.message, 'error')
      setBusy(false)
    }
  }

  if (busy) {
    return <Loading topic={topic.trim()} />
  }

  return (
    <>
      <Navbar />
      <main>
        <section className="hero">
          <div className="hero-glow" />
          <div className="wrap hero-content">
            <span className="pill">
              <span className="dot" /> Gerado na hora · em segundos
            </span>
            <h1>
              Escreve o que queres aprender.
              <br />
              Recebe um <span className="gradient-text">plano de estudos</span> completo.
            </h1>
            <p className="lead">
              A Trilha desenha do zero, na hora, um percurso dividido por dias, com tópicos
              explicativos e mini-quizzes para testares o que aprendeste. Para estudantes,
              autodidatas e curiosos.
            </p>

            <form className="card gen-card" onSubmit={submit}>
              <label className="field-label" htmlFor="topic">
                O que queres aprender?
              </label>
              <textarea
                id="topic"
                className="topic-input"
                rows={2}
                maxLength={160}
                placeholder="Ex.: Quero aprender React do zero e construir uma aplicação real"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              />

              <div className="chips">
                {SUGGESTIONS.map((s) => (
                  <button key={s} type="button" className="chip" onClick={() => setTopic(s)}>
                    {s}
                  </button>
                ))}
              </div>

              <div className="grid-2">
                <div>
                  <span className="field-label">Duração</span>
                  <div className="toggle-row">
                    {DURATIONS.map((d) => (
                      <button
                        key={d}
                        type="button"
                        className={`toggle ${days === d ? 'active' : ''}`}
                        onClick={() => setDays(d)}
                      >
                        {d}d
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="field-label">Nível</span>
                  <div className="toggle-row">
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
              </div>

              <button type="submit" className="btn-primary" disabled={busy}>
                {busy ? 'A preparar…' : (
                  <>
                    <ArrowRight /> Gerar o meu plano de estudos
                  </>
                )}
              </button>
            </form>
          </div>
        </section>

        <section className="wrap">
          <div className="features">
            <article className="card feature">
              <span className="feature-icon">
                <CalendarDays />
              </span>
              <h3>Plano por dias</h3>
              <p>
                Progressão lógica do simples ao avançado, com objetivos claros para cada dia.
              </p>
            </article>
            <article className="card feature">
              <span className="feature-icon">
                <BookOpen />
              </span>
              <h3>Tópicos explicativos</h3>
              <p>Cada dia traz conceitos explicados de forma prática, com exemplos concretos.</p>
            </article>
            <article className="card feature">
              <span className="feature-icon">
                <ListChecks />
              </span>
              <h3>Mini-quizzes</h3>
              <p>Testa os conhecimentos no fim de cada dia e acompanha o teu progresso.</p>
            </article>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">Trilha · Projeto Integrado 3 · Feito com React e Node.js</div>
      </footer>
    </>
  )
}
