import { db } from './db.js'

function toApi(row) {
  return {
    id: row.id,
    topic: row.topic,
    level: row.level,
    totalDays: row.total_days,
    title: row.title,
    summary: row.summary,
    matched: row.matched,
    createdAt: row.created_at,
    progress: safeParse(row.progress, []),
    days: safeParse(row.content, [])
  }
}

function safeParse(value, fallback) {
  try {
    return typeof value === 'string' ? JSON.parse(value) : Array.isArray(value) ? value : fallback
  } catch {
    return fallback
  }
}

export async function savePlan(plan) {
  db.prepare(
    `INSERT INTO plans (id, topic, level, total_days, title, summary, content, progress, matched, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    plan.id,
    plan.topic,
    plan.level,
    plan.totalDays,
    plan.title,
    plan.summary,
    JSON.stringify(plan.days),
    '[]',
    plan.matched,
    new Date().toISOString()
  )
}

export async function listPlans() {
  return db
    .prepare(
      `SELECT id, topic, level, total_days, title, summary, matched, progress, created_at
       FROM plans ORDER BY created_at DESC`
    )
    .all()
    .map((row) => ({
      ...row,
      progress: safeParse(row.progress, [])
    }))
}

export async function getPlan(id) {
  const row = db.prepare(`SELECT * FROM plans WHERE id = ?`).get(id)
  return row ? toApi(row) : null
}

export async function updateProgress(id, progress) {
  const info = db.prepare(`UPDATE plans SET progress = ? WHERE id = ?`).run(JSON.stringify(progress), id)
  return info.changes > 0
}

export async function deletePlan(id) {
  db.prepare(`DELETE FROM plans WHERE id = ?`).run(id)
}
