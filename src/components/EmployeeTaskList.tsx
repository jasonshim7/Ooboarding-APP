'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import type { OnboardingTask, TaskStatus } from '@/lib/types'

const OWNER_COLORS: Record<string, string> = {
  HR:       'bg-blue-50 text-blue-600 border-blue-100',
  IT:       'bg-violet-50 text-violet-600 border-violet-100',
  Finance:  'bg-emerald-50 text-emerald-600 border-emerald-100',
  Manager:  'bg-orange-50 text-orange-600 border-orange-100',
  Employee: 'bg-teal-50 text-teal-700 border-teal-100',
}

async function patchTask(taskId: string, status: TaskStatus, hireId: string) {
  const res = await fetch(`/api/tasks/${taskId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status, hireId }),
  })
  if (!res.ok) throw new Error('Failed to update task')
}

interface Props {
  initialTasks: OnboardingTask[]
  hireId: string
}

export default function EmployeeTaskList({ initialTasks, hireId }: Props) {
  const [tasks, setTasks] = useState(initialTasks)
  const [updating, setUpdating] = useState<string | null>(null)
  const router = useRouter()

  const completedCount = tasks.filter(t => t.status === 'Completed').length
  const progress = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0

  const grouped = tasks.reduce<Record<string, OnboardingTask[]>>((acc, task) => {
    if (!acc[task.task_category]) acc[task.task_category] = []
    acc[task.task_category].push(task)
    return acc
  }, {})

  // Update task status and sync to server
  async function updateStatus(taskId: string, newStatus: TaskStatus) {
    if (updating === taskId) return
    setUpdating(taskId)

    // Optimistic update
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: newStatus } : t))

    try {
      await patchTask(taskId, newStatus, hireId)
      router.refresh()
    } catch {
      // Revert on error
      setTasks(initialTasks)
      alert('Update failed. Please try again.')
    } finally {
      setUpdating(null)
    }
  }

  // Circle click: toggle between Completed and Not Started
  function handleCircleClick(task: OnboardingTask) {
    const next: TaskStatus = task.status === 'Completed' ? 'Not Started' : 'Completed'
    updateStatus(task.id, next)
  }

  return (
    <div>
      {/* Progress bar */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 mb-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold text-slate-700">Overall Progress</span>
          <span className="text-sm text-slate-500">
            {completedCount} of {tasks.length} tasks done
          </span>
        </div>
        <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{
              width: `${progress}%`,
              background: progress === 100 ? '#10b981' : '#3b82f6',
            }}
          />
        </div>
        <div className="flex items-center justify-between mt-2">
          <p className="text-xs text-slate-400">{progress}% complete</p>
          {progress === 100 && (
            <p className="text-xs font-medium text-emerald-600">🎉 Onboarding complete!</p>
          )}
        </div>
      </div>

      {/* Owner legend */}
      <div className="flex flex-wrap gap-2 mb-4 items-center">
        <span className="text-xs text-slate-400">Assigned to:</span>
        {Object.entries(OWNER_COLORS).map(([owner, cls]) => (
          <span key={owner} className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs border ${cls}`}>
            {owner}
          </span>
        ))}
      </div>

      {/* Task groups */}
      <div className="space-y-4">
        {Object.entries(grouped).map(([category, catTasks]) => {
          const catDone = catTasks.filter(t => t.status === 'Completed').length
          return (
            <div key={category} className="bg-white rounded-xl border border-slate-200 overflow-hidden">
              <div className="px-5 py-3 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-700">{category}</h3>
                <span className="text-xs text-slate-400">{catDone}/{catTasks.length}</span>
              </div>

              <div className="divide-y divide-slate-100">
                {catTasks.map(task => {
                  const done = task.status === 'Completed'
                  const busy = updating === task.id
                  const ownerCls = OWNER_COLORS[task.owner] ?? 'bg-slate-50 text-slate-600 border-slate-100'

                  return (
                    <div key={task.id} className={`px-5 py-4 flex items-start gap-4 transition-colors ${done ? 'bg-slate-50/50' : ''}`}>
                      {/* Clickable circle checkbox */}
                      <button
                        onClick={() => handleCircleClick(task)}
                        disabled={busy}
                        aria-label={done ? 'Mark as not started' : 'Mark as completed'}
                        className={`mt-0.5 w-6 h-6 rounded-full border-2 shrink-0 flex items-center justify-center transition-all
                          ${busy ? 'opacity-40 cursor-wait' : 'cursor-pointer hover:scale-110'}
                          ${done
                            ? 'bg-green-500 border-green-500 text-white'
                            : task.status === 'In Progress'
                            ? 'border-blue-400 hover:border-blue-500'
                            : task.status === 'Blocked'
                            ? 'border-red-400'
                            : 'border-slate-300 hover:border-blue-400'
                          }`}
                      >
                        {done && (
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                        {busy && !done && (
                          <svg className="w-3 h-3 animate-spin text-slate-400" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/>
                          </svg>
                        )}
                      </button>

                      {/* Task info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className={`text-sm font-medium ${done ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                            {task.task_name}
                          </span>
                          <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-xs border ${ownerCls}`}>
                            {task.owner}
                          </span>
                        </div>
                        {task.description && (
                          <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{task.description}</p>
                        )}
                        {task.due_date && (
                          <p className="text-xs text-slate-400 mt-0.5">
                            Due:{' '}
                            {new Date(task.due_date + 'T00:00:00').toLocaleDateString('en-US', {
                              month: 'short', day: 'numeric', year: 'numeric',
                            })}
                          </p>
                        )}
                      </div>

                      {/* Status select — for finer control beyond the checkbox */}
                      <div className="shrink-0">
                        <select
                          value={task.status}
                          disabled={busy}
                          onChange={e => updateStatus(task.id, e.target.value as TaskStatus)}
                          className={`text-xs border rounded-md px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-400 disabled:opacity-50 cursor-pointer
                            ${done ? 'border-green-200 bg-green-50 text-green-700' : 'border-slate-200 bg-white text-slate-600'}`}
                        >
                          <option value="Not Started">Not Started</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Completed">Completed</option>
                          <option value="Blocked">Blocked</option>
                        </select>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
