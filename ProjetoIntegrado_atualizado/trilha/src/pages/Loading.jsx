import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar.jsx'

const STEPS = [
  'A interpretar o teu objetivo…',
  'A desenhar o percurso de aprendizagem…',
  'A detalhar tópicos e exemplos…',
  'A preparar os mini-quizzes…'
]

export default function Loading({ topic }) {
  const [done, setDone] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setDone((d) => (d < STEPS.length ? d + 1 : d))
    }, 900)
    return () => clearInterval(timer)
  }, [])

  return (
    <>
      <Navbar />
      <main className="wrap loading">
        <div className="spinner" />
        <h2 className="font-display" style={{ marginTop: 32, fontSize: '1.5rem' }}>
          A criar o teu plano sobre <span className="gradient-text">{topic}</span>
        </h2>
        <p style={{ color: 'var(--muted)', marginTop: 8 }}>Isto leva alguns segundos.</p>
        <ul className="steps">
          {STEPS.map((step, i) => (
            <li key={step} className={i < done ? 'done' : ''}>
              <span className="step-mark">{i < done ? '✓' : '•'}</span>
              {step}
            </li>
          ))}
        </ul>
      </main>
    </>
  )
}
