import type { OnboardingStatus, TaskStatus } from '@/lib/types'

type AnyStatus = OnboardingStatus | TaskStatus

const CONFIG: Record<AnyStatus, { dot: string; text: string; bg: string }> = {
  'Not Started': { dot: 'bg-slate-400',   text: 'text-slate-600', bg: 'bg-slate-100'  },
  'In Progress': { dot: 'bg-blue-500',    text: 'text-blue-700',  bg: 'bg-blue-50'    },
  'Completed':   { dot: 'bg-emerald-500', text: 'text-emerald-700', bg: 'bg-emerald-50' },
  'Delayed':     { dot: 'bg-amber-500',   text: 'text-amber-700', bg: 'bg-amber-50'   },
  'Blocked':     { dot: 'bg-red-500',     text: 'text-red-700',   bg: 'bg-red-50'     },
}

export default function StatusBadge({ status }: { status: AnyStatus }) {
  const c = CONFIG[status] ?? CONFIG['Not Started']
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${c.bg} ${c.text}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${c.dot}`} />
      {status}
    </span>
  )
}
