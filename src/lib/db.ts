import { neon } from '@neondatabase/serverless'
import type { NewHire, OnboardingTask, TaskTemplate } from './types'

function db() {
  return neon(process.env.DATABASE_URL!)
}


// ── New Hires ──────────────────────────────────────────────

export async function getNewHires(): Promise<NewHire[]> {
  const sql = db()
  const rows = await sql`SELECT * FROM new_hires ORDER BY start_date DESC`
  return rows as unknown as NewHire[]
}

export async function getNewHire(id: string): Promise<NewHire | null> {
  const sql = db()
  const rows = await sql`SELECT * FROM new_hires WHERE id = ${id}`
  return (rows[0] as unknown as NewHire) ?? null
}

export async function getNewHireByEmail(email: string): Promise<NewHire | null> {
  const sql = db()
  const rows = await sql`SELECT * FROM new_hires WHERE LOWER(email) = LOWER(${email})`
  return (rows[0] as unknown as NewHire) ?? null
}

export async function createNewHire(
  data: Omit<NewHire, 'id' | 'created_at' | 'updated_at'>
): Promise<NewHire> {
  const sql = db()
  const id = crypto.randomUUID()
  const now = new Date().toISOString()
  const rows = await sql`
    INSERT INTO new_hires (
      id, full_name, preferred_name, country, email, position, department,
      manager_name, start_date, employment_type, onboarding_status, notes,
      created_at, updated_at
    ) VALUES (
      ${id}, ${data.full_name}, ${data.preferred_name ?? null}, ${data.country},
      ${data.email}, ${data.position}, ${data.department}, ${data.manager_name ?? null},
      ${data.start_date}, ${data.employment_type}, ${data.onboarding_status},
      ${data.notes ?? null}, ${now}, ${now}
    )
    RETURNING *
  `
  return rows[0] as unknown as NewHire
}

export async function updateNewHire(id: string, updates: Partial<NewHire>): Promise<void> {
  const sql = db()
  const now = new Date().toISOString()
  // Only onboarding_status is updated in practice (derived from task completions)
  if (updates.onboarding_status !== undefined) {
    await sql`
      UPDATE new_hires
      SET onboarding_status = ${updates.onboarding_status}, updated_at = ${now}
      WHERE id = ${id}
    `
  }
}

// ── Onboarding Tasks ───────────────────────────────────────

export async function getOnboardingTasks(hireId?: string): Promise<OnboardingTask[]> {
  const sql = db()
  const rows = hireId
    ? await sql`
        SELECT * FROM onboarding_tasks
        WHERE new_hire_id = ${hireId}
        ORDER BY due_date ASC NULLS LAST
      `
    : await sql`SELECT * FROM onboarding_tasks ORDER BY due_date ASC NULLS LAST`
  return rows as unknown as OnboardingTask[]
}

export async function createOnboardingTasks(
  tasks: Omit<OnboardingTask, 'id' | 'created_at' | 'updated_at'>[]
): Promise<void> {
  if (tasks.length === 0) return
  const sql = db()
  const now = new Date().toISOString()
  // Insert each task individually (simple and safe for small batches)
  for (const t of tasks) {
    await sql`
      INSERT INTO onboarding_tasks (
        id, new_hire_id, task_name, task_category, country, owner,
        due_date, status, description, created_at, updated_at
      ) VALUES (
        ${crypto.randomUUID()}, ${t.new_hire_id}, ${t.task_name}, ${t.task_category},
        ${t.country}, ${t.owner}, ${t.due_date ?? null}, ${t.status},
        ${t.description ?? null}, ${now}, ${now}
      )
    `
  }
}

export async function updateTask(id: string, updates: Partial<OnboardingTask>): Promise<void> {
  const sql = db()
  const now = new Date().toISOString()

  // Only status is ever updated in practice; always bump updated_at
  const status = updates.status
  await sql`
    UPDATE onboarding_tasks
    SET status = ${status!}, updated_at = ${now}
    WHERE id = ${id}
  `
}

// ── Task Templates ─────────────────────────────────────────

export async function getTaskTemplates(): Promise<TaskTemplate[]> {
  const sql = db()
  const rows = await sql`SELECT * FROM task_templates ORDER BY country, id`
  return rows as unknown as TaskTemplate[]
}

export async function getActiveTemplatesByCountry(country: string): Promise<TaskTemplate[]> {
  const sql = db()
  const rows = await sql`
    SELECT * FROM task_templates
    WHERE country = ${country} AND is_active = true
    ORDER BY id
  `
  return rows as unknown as TaskTemplate[]
}
