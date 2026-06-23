import { NextRequest, NextResponse } from 'next/server'
import { createNewHire, createOnboardingTasks, getActiveTemplatesByCountry } from '@/lib/db'
import type { TaskTemplate } from '@/lib/types'

function addDays(dateStr: string, days: number): string {
  const d = new Date(dateStr + 'T00:00:00')
  d.setDate(d.getDate() + days)
  return d.toISOString().split('T')[0]
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()

    const hire = await createNewHire({
      full_name: body.full_name,
      preferred_name: body.preferred_name || null,
      country: body.country,
      email: body.email,
      position: body.position,
      department: body.department,
      manager_name: body.manager_name || null,
      start_date: body.start_date,
      employment_type: body.employment_type,
      onboarding_status: 'Not Started',
      notes: body.notes || null,
    })

    // Auto-generate tasks from active templates for the selected country
    const templates = await getActiveTemplatesByCountry(body.country)
    if (templates.length > 0) {
      await createOnboardingTasks(
        (templates as TaskTemplate[]).map(t => ({
          new_hire_id: hire.id,
          task_name: t.task_name,
          task_category: t.task_category,
          country: t.country,
          owner: t.owner,
          due_date: addDays(hire.start_date, t.default_due_offset_days),
          status: 'Not Started' as const,
          description: t.description,
        }))
      )
    }

    return NextResponse.json({ id: hire.id })
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 })
  }
}
