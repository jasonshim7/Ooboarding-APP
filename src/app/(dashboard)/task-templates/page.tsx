import { getTaskTemplates } from '@/lib/db'
import type { TaskTemplate, Country } from '@/lib/types'
import { ClipboardList } from 'lucide-react'

export const dynamic = 'force-dynamic'

const COUNTRIES: Country[] = ['Korea', 'Japan']

const OWNER_COLORS: Record<string, string> = {
  HR:       'bg-blue-50 text-blue-700 border-blue-100',
  IT:       'bg-violet-50 text-violet-700 border-violet-100',
  Finance:  'bg-emerald-50 text-emerald-700 border-emerald-100',
  Manager:  'bg-orange-50 text-orange-700 border-orange-100',
  Employee: 'bg-teal-50 text-teal-700 border-teal-100',
}

export default async function TaskTemplatesPage() {
  const templates = await getTaskTemplates()
  const byCountry = COUNTRIES.reduce<Record<Country, TaskTemplate[]>>(
    (acc, c) => ({ ...acc, [c]: templates.filter(t => t.country === c) }),
    {} as Record<Country, TaskTemplate[]>
  )

  return (
    <div className="p-8">
      <div className="mb-7">
        <h1 className="text-2xl font-bold text-slate-900">Task Templates</h1>
        <p className="text-slate-500 text-sm mt-0.5">
          Country-specific onboarding tasks. Automatically assigned when a new hire is created.
        </p>
      </div>

      <div className="space-y-8">
        {COUNTRIES.map(country => {
          const list = byCountry[country]
          const byCategory = list.reduce<Record<string, TaskTemplate[]>>((acc, t) => {
            if (!acc[t.task_category]) acc[t.task_category] = []
            acc[t.task_category].push(t)
            return acc
          }, {})

          return (
            <div key={country}>
              {/* Country header */}
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">{country === 'Korea' ? '🇰🇷' : '🇯🇵'}</span>
                <div>
                  <h2 className="text-base font-bold text-slate-900">{country}</h2>
                  <p className="text-xs text-slate-400">{list.length} tasks · {Object.keys(byCategory).length} categories</p>
                </div>
              </div>

              {/* Categories */}
              <div className="space-y-3">
                {Object.entries(byCategory).map(([category, catTemplates]) => (
                  <div key={category} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="px-5 py-3 bg-slate-50/80 border-b border-slate-100 flex items-center gap-2">
                      <ClipboardList size={13} className="text-slate-400" />
                      <span className="text-sm font-semibold text-slate-700">{category}</span>
                      <span className="ml-auto text-xs text-slate-400">{catTemplates.length} tasks</span>
                    </div>
                    <div className="divide-y divide-slate-100">
                      {catTemplates.map(t => (
                        <div key={t.id} className={`px-5 py-4 flex items-start gap-4 ${!t.is_active ? 'opacity-40' : ''}`}>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-sm font-medium text-slate-800">{t.task_name}</span>
                              <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs border ${OWNER_COLORS[t.owner] ?? 'bg-slate-50 text-slate-600 border-slate-100'}`}>
                                {t.owner}
                              </span>
                            </div>
                            {t.description && (
                              <p className="text-xs text-slate-400 mt-1 leading-relaxed">{t.description}</p>
                            )}
                          </div>
                          <div className="shrink-0 text-right">
                            <span className="text-xs font-mono bg-slate-100 text-slate-600 px-2 py-1 rounded-md">
                              {t.default_due_offset_days === 0
                                ? 'Day 0'
                                : t.default_due_offset_days > 0
                                ? `+${t.default_due_offset_days}d`
                                : `${t.default_due_offset_days}d`}
                            </span>
                            <p className="text-xs text-slate-400 mt-1">
                              {t.default_due_offset_days === 0
                                ? 'on start date'
                                : t.default_due_offset_days > 0
                                ? 'after start'
                                : 'before start'}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
