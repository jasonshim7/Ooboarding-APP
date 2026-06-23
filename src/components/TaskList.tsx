'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import StatusBadge from '@/components/StatusBadge'
import type { OnboardingTask, TaskStatus } from '@/lib/types'
import { RefreshCw } from 'lucide-react'

const TASK_STATUSES: TaskStatus[] = ['Not Started', 'In Progress', 'Completed', 'Blocked']

const OWNER_COLORS: Record<string, string> = {
  HR:       'bg-blue-50 text-blue-700 border-blue-100',
  IT:       'bg-violet-50 text-violet-700 border-violet-100',
  Finance:  'bg-emerald-50 text-emerald-700 border-emerald-100',
  Manager:  'bg-orange-50 text-orange-700 border-orange-100',
  Employee: 'bg-teal-50 text-teal-700 border-teal-100',
}

function relativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime()
  const s = Math.floor(diff / 1000)
  if (s < 60) return 'just now'
  const m = Math.floor(s / 60)
  if (m < 60) return `${m}m ago`
  const h = Math.floor(m / 60)
  if (h < 24) return `${h}h ago`
  return `${Math.floor(h / 24)}d ago`
}

interface Props {
  initialTasks: OnboardingTask[]
  hireId: string
}

export default function TaskList({ initialTasks, hireId }: Props) {
  const [tasks, setTasks] = useState(initialTasks)
  const [updating, setUpdating] = useState<string | null>(null)
  const [lastRefresh, setLastRefresh] = useState<Date>(new Date())
  const [, setTick] = useState(0)
  const router = useRouter()

  useEffect(() => {
    const id = setInterval(() => setTick(n => n + 1), 30_000)
    return () => clearInterval(id)
  }, [])

  const refresh = useCallback(() => {
    router.refresh()
    setLastRefresh(new Date())
  }, [router])

  useEffect(() => {
    const id = setInterval(refresh, 15_000)
    return () => clearInterval(id)
  }, [refresh])

  useEffect(() => {
    setTasks(initialTasks)
  }, [initialTasks])

  const completedCount = tasks.filter(t => t.status === 'Completed').length
  const progress = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0

  const grouped = tasks.reduce<Record<string, OnboardingTask[]>>((acc, task) => {
    if (!acc[task.task_category]) acc[task.task_category] = []
    acc[task.task_category].push(task)
    return acc
  }, {})

  async function handleStatusChange(taskId: string, newStatus: TaskStatus) {
    setUpdating(taskId)
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: newStatus } : t))

    const res = await fetch(`/api/tasks/${taskId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus, hireId }),
    })

    if (!res.ok) {
      alert('Failed to update task status')
      setTasks(initialTasks)
    }
    setUpdating(null)
    router.refresh()
  }

  return (
    <div>
      {/* Progress + refresh bar */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 mb-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-slate-700">
            Onboarding Progress
          </span>
          <span className="text-sm font-semibold text-slate-900">
            {completedCount} / {tasks.length} tasks
          </span>
        </div>
        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${progress === 100 ? 'bg-emerald-500' : 'bg-blue-500'}`}
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex items-center justify-between mt-2">
          <p className="text-xs text-slate-400">{progress}% complete</p>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400">
              Last refreshed {relativeTime(lastRefresh.toISOString())}
            </span>
            <button
              onClick={refresh}
              className="inline-flex items-center gap-1 text-xs text-blue-500 hover:text-blue-700 transition-colors"
            >
              <RefreshCw size={11} />
              Refresh now
            </button>
          </div>
        </div>
      </div>

      {/* Tasks grouped by category */}
      <div className="space-y-4">
        {Object.entries(grouped).map(([category, catTasks]) => {
          const catDone = catTasks.filter(t => t.status === 'Completed').length
          return (
            <div key={category} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-5 py-3 bg-slate-50/80 border-b border-slate-100 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-700">{category}</h3>
                <span className="text-xs text-slate-400">{catDone}/{catTasks.length} done</span>
              </div>
              <div className="divide-y divide-slate-100">
                {catTasks.map(task => {
                  const ownerCls = OWNER_COLORS[task.owner] ?? 'bg-slate-50 text-slate-600 border-slate-100'
                  return (
                    <div key={task.id} className="px-5 py-4 flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-sm font-medium text-slate-800">{task.task_name}</span>
                          <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-xs border ${ownerCls}`}>
                            {task.owner}
                          </span>
                        </div>
                        {task.description && (
                          <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{task.description}</p>
                        )}
                        <div className="flex items-center gap-3 mt-1">
                          {task.due_date && (
                            <p className="text-xs text-slate-400">
                              Due{' '}
                              {new Date(task.due_date + 'T00:00:00').toLocaleDateString('en-US', {
                                month: 'short', day: 'numeric', year: 'numeric',
                              })}
                            </p>
                          )}
                          <p className="text-xs text-slate-300">
                            Updated {relativeTime(task.updated_at)}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <StatusBadge status={task.status} />
                        <select
                          value={task.status}
                          disabled={updating === task.id}
                          onChange={e => handleStatusChange(task.id, e.target.value as TaskStatus)}
                          className="text-xs border border-slate-200 rounded-md px-2 py-1.5 bg-white text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 cursor-pointer"
                        >
                          {TASK_STATUSES.map(s => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )
        })}

        {tasks.length === 0 && (
          <div className="bg-white rounded-xl border border-slate-200 px-6 py-12 text-center text-slate-400 text-sm">
            No tasks assigned yet.
          </div>
        )}
      </div>
    </div>
  )
}
