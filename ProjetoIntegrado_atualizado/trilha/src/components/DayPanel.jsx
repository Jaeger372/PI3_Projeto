import { useState } from 'react'
import { BookOpen, CheckCircle, ChevronDown, ListChecks } from './Icons.jsx'

function Topic({ topic, index }) {
  const [open, setOpen] = useState(index === 0)
  return (
    <div className={`card topic ${open ? 'open' : ''}`}>
      <button type="button" className="topic-head" onClick={() => setOpen((v) => !v)}>
        <span className="left">
          <span className="topic-index">{index + 1}</span>
          <span className="name">{topic.name}</span>
        </span>
        <span className="chev">
          <ChevronDown />
        </span>
      </button>
      <div className="topic-body">
        <div className="topic-body-inner">{topic.explanation}</div>
      </div>
    </div>
  )
}

const TYPE_LABEL = {
  single: 'Escolha única',
  multi: 'Escolha múltipla',
  bool: 'Verdadeiro ou falso',
  order: 'Ordenar',
  fill: 'Preencher',
  code: 'Código'
}

const DIFF_LABEL = { 1: 'base', 2: 'intermédio', 3: 'avançado' }

function normalize(text) {
  return String(text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function seededShuffle(list, seed) {
  const arr = list.map((value, index) => ({ value, index }))
  let s = (seed * 9301 + 49297) % 233280
  for (let i = arr.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280
    const j = Math.floor((s / 233280) * (i + 1))
    const tmp = arr[i]
    arr[i] = arr[j]
    arr[j] = tmp
  }
  return arr
}

function sameSet(a, b) {
  if (a.length !== b.length) return false
  const s = [...a].sort((x, y) => x - y)
  const t = [...b].sort((x, y) => x - y)
  return s.every((v, i) => v === t[i])
}

function OptionButton({ label, state, disabled, onClick }) {
  let cls = 'option'
  if (state === 'correct') cls += ' correct'
  else if (state === 'wrong') cls += ' wrong'
  if (disabled) cls += ' locked'
  return (
    <button type="button" className={cls} disabled={disabled} onClick={onClick}>
      {label}
    </button>
  )
}

function Quiz({ question, index, onResult }) {
  const [answered, setAnswered] = useState(false)
  const [correct, setCorrect] = useState(false)
  const [showHint, setShowHint] = useState(false)

  const [picked, setPicked] = useState(null)
  const [multiPicked, setMultiPicked] = useState([])
  const [orderPool, setOrderPool] = useState(() => {
    if (question.t !== 'order') return []
    let perm = seededShuffle(question.items.map((v, i) => i), index + 1).map((x) => x.value)
    if (perm.every((v, i) => v === i)) perm = perm.map((_, i) => (i + 1) % perm.length)
    return perm
  })
  const [orderChosen, setOrderChosen] = useState([])
  const [text, setText] = useState('')

  function settle(ok) {
    setAnswered(true)
    setCorrect(ok)
    if (onResult) onResult(index, ok)
  }

  function pickSingle(i) {
    if (answered) return
    setPicked(i)
    settle(i === question.ans)
  }

  function pickBool(value) {
    if (answered) return
    setPicked(value)
    settle(value === question.ansBool)
  }

  function toggleMulti(i) {
    if (answered) return
    setMultiPicked((prev) => (prev.includes(i) ? prev.filter((v) => v !== i) : [...prev, i]))
  }

  function checkMulti() {
    if (answered || multiPicked.length === 0) return
    settle(sameSet(multiPicked, question.ansMulti))
  }

  function addToOrder(item) {
    if (answered) return
    setOrderPool((prev) => prev.filter((v) => v !== item))
    setOrderChosen((prev) => [...prev, item])
  }

  function removeFromOrder(pos) {
    if (answered) return
    const item = orderChosen[pos]
    setOrderChosen((prev) => prev.filter((_, i) => i !== pos))
    setOrderPool((prev) => [...prev, item])
  }

  function checkOrder() {
    if (answered || orderChosen.length !== question.items.length) return
    settle(orderChosen.every((v, i) => v === i))
  }

  function checkFill() {
    if (answered) return
    const value = normalize(text)
    if (!value) return
    const ok = (question.accept || []).some((a) => normalize(a) === value)
    settle(ok)
  }

  function optionState(i) {
    if (!answered) return null
    if (question.t === 'multi') {
      const should = question.ansMulti.includes(i)
      const did = multiPicked.includes(i)
      if (should) return 'correct'
      if (did) return 'wrong'
      return null
    }
    if (i === question.ans) return 'correct'
    if (i === picked) return 'wrong'
    return null
  }

  const label = TYPE_LABEL[question.t] || 'Pergunta'

  return (
    <div className="card quiz-card">
      <div className="quiz-meta">
        <span className={`quiz-type ${question.t}`}>{label}</span>
        {question.d && <span className={`quiz-diff d${question.d}`}>{DIFF_LABEL[question.d]}</span>}
      </div>
      <p className="q">{question.q}</p>

      {question.code && <pre className="code-block">{question.code}</pre>}

      {question.t === 'single' && (
        <div className="options">
          {question.opts.map((option, i) => (
            <OptionButton
              key={i}
              label={option}
              state={optionState(i)}
              disabled={answered}
              onClick={() => pickSingle(i)}
            />
          ))}
        </div>
      )}

      {question.t === 'code' && (
        <div className="options">
          {question.opts.map((option, i) => (
            <OptionButton
              key={i}
              label={option}
              state={optionState(i)}
              disabled={answered}
              onClick={() => pickSingle(i)}
            />
          ))}
        </div>
      )}

      {question.t === 'bool' && (
        <div className="options bool-options">
          {[
            { value: true, label: 'Verdadeiro' },
            { value: false, label: 'Falso' }
          ].map((opt) => {
            let state = null
            if (answered) {
              if (opt.value === question.ansBool) state = 'correct'
              else if (opt.value === picked) state = 'wrong'
            }
            return (
              <OptionButton
                key={String(opt.value)}
                label={opt.label}
                state={state}
                disabled={answered}
                onClick={() => pickBool(opt.value)}
              />
            )
          })}
        </div>
      )}

      {question.t === 'multi' && (
        <>
          <p className="quiz-note">Seleciona todas as opções corretas.</p>
          <div className="options">
            {question.opts.map((option, i) => {
              const state = answered
                ? question.ansMulti.includes(i)
                  ? 'correct'
                  : multiPicked.includes(i)
                    ? 'wrong'
                    : null
                : null
              let cls = 'option'
              if (multiPicked.includes(i) && !answered) cls += ' selected'
              if (state === 'correct') cls += ' correct'
              else if (state === 'wrong') cls += ' wrong'
              if (answered) cls += ' locked'
              return (
                <button key={i} type="button" className={cls} disabled={answered} onClick={() => toggleMulti(i)}>
                  <span className="check-box">{multiPicked.includes(i) ? '✓' : ''}</span>
                  {option}
                </button>
              )
            })}
          </div>
          {!answered && (
            <button type="button" className="btn-check" disabled={multiPicked.length === 0} onClick={checkMulti}>
              Verificar resposta
            </button>
          )}
        </>
      )}

      {question.t === 'order' && (
        <>
          <p className="quiz-note">Clica pela ordem correta.</p>
          <ol className="order-chosen">
            {orderChosen.map((item, pos) => (
              <li key={item}>
                <button type="button" className="order-item placed" disabled={answered} onClick={() => removeFromOrder(pos)}>
                  <span className="order-pos">{pos + 1}</span>
                  {question.items[item]}
                </button>
              </li>
            ))}
            {orderChosen.length === 0 && <li className="order-empty">Ainda não escolheste nenhum passo.</li>}
          </ol>
          {!answered && (
            <div className="order-pool">
              {orderPool.map((item) => (
                <button key={item} type="button" className="order-item" onClick={() => addToOrder(item)}>
                  {question.items[item]}
                </button>
              ))}
            </div>
          )}
          {!answered && (
            <button
              type="button"
              className="btn-check"
              disabled={orderChosen.length !== question.items.length}
              onClick={checkOrder}
            >
              Verificar resposta
            </button>
          )}
        </>
      )}

      {question.t === 'fill' && (
        <div className="fill-row">
          <input
            type="text"
            className="fill-input"
            placeholder="Escreve a tua resposta"
            value={text}
            disabled={answered}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') checkFill()
            }}
          />
          {!answered && (
            <button type="button" className="btn-check" disabled={!text.trim()} onClick={checkFill}>
              Verificar
            </button>
          )}
        </div>
      )}

      {question.hint && !answered && (
        <div className="hint-row">
          {showHint ? (
            <p className="hint">Dica: {question.hint}</p>
          ) : (
            <button type="button" className="btn-hint" onClick={() => setShowHint(true)}>
              Ver dica
            </button>
          )}
        </div>
      )}

      {answered && (
        <p className={`feedback ${correct ? 'ok' : 'no'}`}>
          <strong>{correct ? 'Resposta correta. ' : 'Não foi desta vez. '}</strong>
          {question.why}
        </p>
      )}
    </div>
  )
}

function scoreLabel(done, total) {
  if (total === 0) return ''
  const pct = Math.round((done / total) * 100)
  if (pct === 100) return 'Excelente — dominaste este dia.'
  if (pct >= 70) return 'Bom trabalho — revê só o que falhou.'
  if (pct >= 40) return 'Estás no caminho — vale a pena revisitar os tópicos.'
  return 'Volta aos tópicos deste dia antes de continuar.'
}

export default function DayPanel({ day, totalDays, onPrev, onNext, onToggleDone, done }) {
  const [results, setResults] = useState({})
  const [runId, setRunId] = useState(day.day)

  if (runId !== day.day) {
    setRunId(day.day)
    setResults({})
  }

  const quiz = day.quiz || []
  const answeredCount = Object.keys(results).length
  const correctCount = Object.values(results).filter(Boolean).length
  const allDone = quiz.length > 0 && answeredCount === quiz.length

  function handleResult(index, ok) {
    setResults((prev) => (index in prev ? prev : { ...prev, [index]: ok }))
  }

  return (
    <article className="fade-in" key={day.day}>
      <div className="card day-card">
        <div>
          <span className="kicker">Dia {day.day}</span>
          <h2>{day.title}</h2>
          {day.goal && (
            <p className="goal">
              <strong>Objetivo:</strong> {day.goal}
            </p>
          )}
        </div>
        <button type="button" className={`btn-done ${done ? 'done' : ''}`} onClick={onToggleDone}>
          {done ? 'Concluído' : 'Marcar concluído'}
        </button>
      </div>

      <h3 className="section-title">
        <BookOpen /> Tópicos explicativos
      </h3>
      {day.topics && day.topics.length > 0 ? (
        day.topics.map((topic, i) => <Topic key={i} topic={topic} index={i} />)
      ) : (
        <p style={{ color: 'var(--muted)' }}>Sem tópicos para este dia.</p>
      )}

      {quiz.length > 0 && (
        <>
          <h3 className="section-title">
            <ListChecks /> Quiz do dia
          </h3>

          <div className="quiz-progress">
            <div className="quiz-progress-bar">
              <span style={{ width: `${Math.round((answeredCount / quiz.length) * 100)}%` }} />
            </div>
            <div className="quiz-progress-txt">
              {answeredCount} de {quiz.length} respondidas
              {answeredCount > 0 && <span className="ok"> · {correctCount} certas</span>}
            </div>
          </div>

          {quiz.map((question, i) => (
            <Quiz key={`${day.day}-${i}`} question={question} index={i} onResult={handleResult} />
          ))}

          {allDone && (
            <div className={`card quiz-score ${correctCount === quiz.length ? 'perfect' : ''}`}>
              <div className="score-num">
                {correctCount}
                <span>/{quiz.length}</span>
              </div>
              <div className="score-txt">
                <strong>Resultado do dia</strong>
                <p>{scoreLabel(correctCount, quiz.length)}</p>
              </div>
            </div>
          )}
        </>
      )}

      <div className="day-nav">
        <button
          type="button"
          className={`btn-nav ${day.day === 1 ? 'hidden' : ''}`}
          onClick={onPrev}
        >
          Dia anterior
        </button>
        <button
          type="button"
          className={`btn-nav next ${day.day === totalDays ? 'hidden' : ''}`}
          onClick={onNext}
        >
          Dia seguinte
        </button>
      </div>
    </article>
  )
}

export { CheckCircle }
