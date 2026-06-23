import fs from 'fs/promises'
import path from 'path'
import type { NewHire, OnboardingTask, TaskTemplate } from './types'

const DB_PATH = path.join(process.cwd(), 'data', 'db.json')

interface Database {
  new_hires: NewHire[]
  onboarding_tasks: OnboardingTask[]
  task_templates: TaskTemplate[]
}

// Serialize writes so concurrent requests don't corrupt the file
let writeQueue = Promise.resolve()

async function read(): Promise<Database> {
  const raw = await fs.readFile(DB_PATH, 'utf-8')
  return JSON.parse(raw)
}

async function write(data: Database): Promise<void> {
  writeQueue = writeQueue.then(() =>
    fs.writeFile(DB_PATH, JSON.stringify(data, null, 2), 'utf-8')
  )
  return writeQueue
}

// ── New Hires ──────────────────────────────────────────────

export async function getNewHires(): Promise<NewHire[]> {
  const db = await read()
  return [...db.new_hires].sort(
    (a, b) => new Date(b.start_date).getTime() - new Date(a.start_date).getTime()
  )
}

export async function getNewHire(id: string): Promise<NewHire | null> {
  const db = await read()
  return db.new_hires.find(h => h.id === id) ?? null
}

export async function getNewHireByEmail(email: string): Promise<NewHire | null> {
  const db = await read()
  return db.new_hires.find(h => h.email.toLowerCase() === email.toLowerCase()) ?? null
}

export async function createNewHire(
  data: Omit<NewHire, 'id' | 'created_at' | 'updated_at'>
): Promise<NewHire> {
  const db = await read()
  const now = new Date().toISOString()
  const hire: NewHire = { ...data, id: crypto.randomUUID(), created_at: now, updated_at: now }
  db.new_hires.push(hire)
  await write(db)
  return hire
}

export async function updateNewHire(id: string, updates: Partial<NewHire>): Promise<void> {
  const db = await read()
  const i = db.new_hires.findIndex(h => h.id === id)
  if (i === -1) return
  db.new_hires[i] = { ...db.new_hires[i], ...updates, updated_at: new Date().toISOString() }
  await write(db)
}

// ── Onboarding Tasks ───────────────────────────────────────

export async function getOnboardingTasks(hireId?: string): Promise<OnboardingTask[]> {
  const db = await read()
  const tasks = hireId ? db.onboarding_tasks.filter(t => t.new_hire_id === hireId) : db.onboarding_tasks
  return [...tasks].sort((a, b) => {
    if (!a.due_date) return 1
    if (!b.due_date) return -1
    return a.due_date.localeCompare(b.due_date)
  })
}

export async function createOnboardingTasks(
  tasks: Omit<OnboardingTask, 'id' | 'created_at' | 'updated_at'>[]
): Promise<void> {
  const db = await read()
  const now = new Date().toISOString()
  db.onboarding_tasks.push(
    ...tasks.map(t => ({ ...t, id: crypto.randomUUID(), created_at: now, updated_at: now }))
  )
  await write(db)
}

export async function updateTask(id: string, updates: Partial<OnboardingTask>): Promise<void> {
  const db = await read()
  const i = db.onboarding_tasks.findIndex(t => t.id === id)
  if (i === -1) return
  db.onboarding_tasks[i] = { ...db.onboarding_tasks[i], ...updates, updated_at: new Date().toISOString() }
  await write(db)
}

// ── Task Templates ─────────────────────────────────────────

export async function getTaskTemplates(): Promise<TaskTemplate[]> {
  const db = await read()
  return db.task_templates
}

export async function getActiveTemplatesByCountry(country: string): Promise<TaskTemplate[]> {
  const db = await read()
  return db.task_templates.filter(t => t.country === country && t.is_active)
}
