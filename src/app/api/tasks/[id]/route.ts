import { NextRequest, NextResponse } from 'next/server'
import { updateTask, getOnboardingTasks, updateNewHire } from '@/lib/db'
import type { OnboardingTask, OnboardingStatus, TaskStatus } from '@/lib/types'

// Recalculate hire onboarding_status based on current task states
function deriveHireStatus(tasks: OnboardingTask[]): string {
  if (tasks.length === 0) return 'Not Started'
  const today = new Date().toISOString().split('T')[0]
  if (tasks.every(t => t.status === 'Completed')) return 'Completed'
  const isDelayed = tasks.some(
    t => t.status === 'Blocked' || (t.due_date && t.due_date < today && t.status !== 'Completed')
  )
  if (isDelayed) return 'Delayed'
  if (tasks.some(t => t.status === 'In Progress' || t.status === 'Completed')) return 'In Progress'
  return 'Not Started'
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const { status, hireId } = await req.json() as { status: TaskStatus; hireId: string }

    await updateTask(id, { status })

    // Sync the parent hire's onboarding_status
    if (hireId) {
      const allTasks = await getOnboardingTasks(hireId)
      const newHireStatus = deriveHireStatus(allTasks)
      await updateNewHire(hireId, { onboarding_status: newHireStatus as OnboardingStatus })
    }

    return NextResponse.json({ ok: true })
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 })
  }
}
