import Link from 'next/link'
import { getNewHires } from '@/lib/db'
import StatusBadge from '@/components/StatusBadge'
import { Plus, Users } from 'lucide-react'

export const dynamic = 'force-dynamic'

const AVATAR_COLORS = [
  'bg-blue-100 text-blue-700',
  'bg-violet-100 text-violet-700',
  'bg-emerald-100 text-emerald-700',
  'bg-amber-100 text-amber-700',
  'bg-rose-100 text-rose-700',
]

function avatarColor(name: string) {
  return AVATAR_COLORS[name.charCodeAt(0) % AVATAR_COLORS.length]
}

function getInitials(name: string) {
  return name.trim().split(/\s+/).map(n => n[0]).join('').toUpperCase().slice(0, 2)
}

export default async function NewHiresPage() {
  const hires = await getNewHires()

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">New Hires</h1>
          <p className="text-slate-500 text-sm mt-0.5">{hires.length} total employees</p>
        </div>
        <Link
          href="/new-hires/add"
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors shadow-sm"
        >
          <Plus size={16} />
          Add New Hire
        </Link>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        {hires.length > 0 ? (
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50">
                <th className="px-6 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Employee</th>
                <th className="px-6 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Role</th>
                <th className="px-6 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Country</th>
                <th className="px-6 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Start Date</th>
                <th className="px-6 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {hires.map(hire => (
                <tr key={hire.id} className="hover:bg-slate-50/60 transition-colors group">
                  <td className="px-6 py-4">
                    <Link href={`/new-hires/${hire.id}`} className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold shrink-0 ${avatarColor(hire.full_name)}`}>
                        {getInitials(hire.full_name)}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900 text-sm group-hover:text-blue-600 transition-colors">
                          {hire.full_name}
                          {hire.preferred_name && (
                            <span className="text-slate-400 font-normal ml-1 text-xs">({hire.preferred_name})</span>
                          )}
                        </p>
                        <p className="text-xs text-slate-400 mt-0.5">{hire.email}</p>
                      </div>
                    </Link>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-slate-700">{hire.position}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{hire.department}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 text-sm text-slate-700">
                      <span>{hire.country === 'Korea' ? '🇰🇷' : '🇯🇵'}</span>
                      {hire.country}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {new Date(hire.start_date + 'T00:00:00').toLocaleDateString('en-US', {
                      year: 'numeric', month: 'short', day: 'numeric',
                    })}
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-600">
                      {hire.employment_type}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={hire.onboarding_status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="px-6 py-20 text-center">
            <div className="w-14 h-14 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users size={24} className="text-slate-400" />
            </div>
            <p className="text-slate-600 font-medium">No new hires yet</p>
            <p className="text-slate-400 text-sm mt-1">Get started by adding your first employee.</p>
            <Link
              href="/new-hires/add"
              className="mt-4 inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
            >
              <Plus size={15} /> Add New Hire
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
