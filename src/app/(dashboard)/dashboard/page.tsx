import Link from 'next/link'
import { getNewHires, getOnboardingTasks } from '@/lib/db'
import StatusBadge from '@/components/StatusBadge'
import { Users, CalendarDays, AlertTriangle, ClipboardCheck, ArrowRight, Plus } from 'lucide-react'

export const dynamic = 'force-dynamic'

function getInitials(name: string) {
  return name.trim().split(/\s+/).map(n => n[0]).join('').toUpperCase().slice(0, 2)
}

const AVATAR_COLORS = [
  'bg-blue-100 text-blue-700',
  'bg-violet-100 text-violet-700',
  'bg-emerald-100 text-emerald-700',
  'bg-amber-100 text-amber-700',
  'bg-rose-100 text-rose-700',
]

function avatarColor(name: string) {
  const i = name.charCodeAt(0) % AVATAR_COLORS.length
  return AVATAR_COLORS[i]
}

export default async function DashboardPage() {
  const [hires, tasks] = await Promise.all([getNewHires(), getOnboardingTasks()])

  const today = new Date().toISOString().split('T')[0]
  const in7Days = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]

  const stats = [
    {
      label: 'Total New Hires',
      value: hires.length,
      Icon: Users,
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600',
    },
    {
      label: 'Starting This Week',
      value: hires.filter(h => h.start_date >= today && h.start_date <= in7Days).length,
      Icon: CalendarDays,
      iconBg: 'bg-emerald-100',
      iconColor: 'text-emerald-600',
    },
    {
      label: 'Delayed',
      value: hires.filter(h => h.onboarding_status === 'Delayed').length,
      Icon: AlertTriangle,
      iconBg: 'bg-amber-100',
      iconColor: 'text-amber-600',
    },
    {
      label: 'Tasks Due This Week',
      value: tasks.filter(
        t => t.due_date && t.due_date >= today && t.due_date <= in7Days && t.status !== 'Completed'
      ).length,
      Icon: ClipboardCheck,
      iconBg: 'bg-rose-100',
      iconColor: 'text-rose-600',
    },
  ]

  const recentHires = hires.slice(0, 6)

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-500 text-sm mt-0.5">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
        <Link
          href="/new-hires/add"
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors shadow-sm"
        >
          <Plus size={16} />
          Add New Hire
        </Link>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map(({ label, value, Icon, iconBg, iconColor }) => (
          <div key={label} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <div className={`w-10 h-10 rounded-lg ${iconBg} flex items-center justify-center mb-3`}>
              <Icon size={18} className={iconColor} />
            </div>
            <p className="text-3xl font-bold text-slate-900">{value}</p>
            <p className="text-sm text-slate-500 mt-1 leading-tight">{label}</p>
          </div>
        ))}
      </div>

      {/* Recent hires */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-slate-900">Recent New Hires</h2>
            <p className="text-xs text-slate-400 mt-0.5">{hires.length} total employees</p>
          </div>
          <Link
            href="/new-hires"
            className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            View all <ArrowRight size={14} />
          </Link>
        </div>

        {recentHires.length > 0 ? (
          <div className="divide-y divide-slate-100">
            {recentHires.map(hire => (
              <Link
                key={hire.id}
                href={`/new-hires/${hire.id}`}
                className="flex items-center gap-4 px-6 py-3.5 hover:bg-slate-50/70 transition-colors group"
              >
                {/* Avatar */}
                <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold shrink-0 ${avatarColor(hire.full_name)}`}>
                  {getInitials(hire.full_name)}
                </div>
                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-slate-900 text-sm group-hover:text-blue-600 transition-colors truncate">
                    {hire.full_name}
                  </p>
                  <p className="text-xs text-slate-400 truncate mt-0.5">
                    {hire.position} · {hire.department}
                  </p>
                </div>
                {/* Country */}
                <span className="text-sm shrink-0">{hire.country === 'Korea' ? '🇰🇷' : '🇯🇵'}</span>
                {/* Start date */}
                <span className="text-xs text-slate-400 shrink-0 hidden sm:block">
                  {new Date(hire.start_date + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </span>
                {/* Status */}
                <StatusBadge status={hire.onboarding_status} />
              </Link>
            ))}
          </div>
        ) : (
          <div className="px-6 py-16 text-center">
            <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Users size={20} className="text-slate-400" />
            </div>
            <p className="text-slate-500 text-sm font-medium">No new hires yet</p>
            <Link href="/new-hires/add" className="mt-2 inline-block text-blue-600 hover:underline text-sm">
              Add the first new hire →
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
