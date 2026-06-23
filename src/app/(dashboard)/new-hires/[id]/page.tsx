import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getNewHire, getOnboardingTasks } from '@/lib/db'
import StatusBadge from '@/components/StatusBadge'
import TaskList from '@/components/TaskList'
import { ChevronLeft, Mail, Building2, User, Calendar, Briefcase, ExternalLink } from 'lucide-react'

export const dynamic = 'force-dynamic'

interface Props { params: Promise<{ id: string }> }

const AVATAR_COLORS = [
  'from-blue-400 to-blue-600',
  'from-violet-400 to-violet-600',
  'from-emerald-400 to-emerald-600',
  'from-amber-400 to-amber-600',
  'from-rose-400 to-rose-600',
]

function avatarGradient(name: string) {
  return AVATAR_COLORS[name.charCodeAt(0) % AVATAR_COLORS.length]
}

function getInitials(name: string) {
  return name.trim().split(/\s+/).map(n => n[0]).join('').toUpperCase().slice(0, 2)
}

export default async function NewHireDetailPage({ params }: Props) {
  const { id } = await params
  const [hire, tasks] = await Promise.all([getNewHire(id), getOnboardingTasks(id)])
  if (!hire) notFound()

  const completedCount = tasks.filter(t => t.status === 'Completed').length
  const progress = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0

  const infoItems = [
    { Icon: Mail,      label: 'Email',           value: hire.email },
    { Icon: Building2, label: 'Department',       value: hire.department },
    { Icon: User,      label: 'Manager',          value: hire.manager_name ?? '—' },
    { Icon: Calendar,  label: 'Start Date',       value: new Date(hire.start_date + 'T00:00:00').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) },
    { Icon: Briefcase, label: 'Employment Type',  value: hire.employment_type },
    { Icon: User,      label: 'Preferred Name',   value: hire.preferred_name ?? '—' },
  ]

  return (
    <div className="p-8 max-w-4xl">
      {/* Breadcrumb */}
      <Link href="/new-hires" className="inline-flex items-center gap-1 text-sm text-slate-400 hover:text-slate-600 mb-6 transition-colors">
        <ChevronLeft size={14} /> New Hires
      </Link>

      {/* Hero header */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 mb-5">
        <div className="flex items-start gap-5">
          {/* Avatar */}
          <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${avatarGradient(hire.full_name)} flex items-center justify-center text-white text-xl font-bold shrink-0 shadow-sm`}>
            {getInitials(hire.full_name)}
          </div>

          {/* Name + meta */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">{hire.full_name}</h1>
                <p className="text-slate-500 text-sm mt-0.5">
                  {hire.position} · {hire.department} · {hire.country === 'Korea' ? '🇰🇷' : '🇯🇵'} {hire.country}
                </p>
              </div>
              <StatusBadge status={hire.onboarding_status} />
            </div>

            {/* Mini progress */}
            <div className="mt-4">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs text-slate-500">Onboarding Progress</span>
                <span className="text-xs font-semibold text-slate-700">{progress}%</span>
              </div>
              <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${progress === 100 ? 'bg-emerald-500' : 'bg-blue-500'}`}
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-xs text-slate-400 mt-1">{completedCount} of {tasks.length} tasks completed</p>
            </div>
          </div>
        </div>

        {/* Info grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6 pt-5 border-t border-slate-100">
          {infoItems.map(({ Icon, label, value }) => (
            <div key={label} className="flex items-start gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center shrink-0 mt-0.5">
                <Icon size={13} className="text-slate-500" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-slate-400">{label}</p>
                <p className="text-sm font-medium text-slate-700 mt-0.5 truncate">{value}</p>
              </div>
            </div>
          ))}
        </div>

        {hire.notes && (
          <div className="mt-4 pt-4 border-t border-slate-100">
            <p className="text-xs text-slate-400 mb-1">Notes</p>
            <p className="text-sm text-slate-600 leading-relaxed">{hire.notes}</p>
          </div>
        )}

        {/* Employee portal link */}
        <div className="mt-4 pt-4 border-t border-slate-100 flex justify-end">
          <a
            href="/employee/portal"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-blue-600 transition-colors"
          >
            <ExternalLink size={12} />
            Preview employee portal
          </a>
        </div>
      </div>

      {/* Task checklist */}
      <div>
        <h2 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
          Onboarding Tasks
          <span className="text-xs font-normal text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
            Auto-refreshes every 15s
          </span>
        </h2>
        <TaskList initialTasks={tasks} hireId={hire.id} />
      </div>
    </div>
  )
}
