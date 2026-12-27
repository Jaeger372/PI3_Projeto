import Database from 'better-sqlite3'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { mkdirSync } from 'node:fs'

const __dirname = dirname(fileURLToPath(import.meta.url))
const dataDir = join(__dirname, '..', 'data')

mkdirSync(dataDir, { recursive: true })

export const db = new Database(join(dataDir, 'trilha.db'))
db.pragma('journal_mode = WAL')

db.exec(`CREATE TABLE IF NOT EXISTS plans (
  id TEXT PRIMARY KEY,
  topic TEXT NOT NULL,
  level TEXT NOT NULL,
  total_days INTEGER NOT NULL,
  title TEXT NOT NULL,
  summary TEXT,
  content TEXT NOT NULL DEFAULT '[]',
  progress TEXT NOT NULL DEFAULT '[]',
  matched TEXT,
  created_at TEXT NOT NULL
)`)

console.log('Base de dados: SQLite')
