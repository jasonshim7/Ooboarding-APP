import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { getNewHire, getOnboardingTasks } from '@/lib/db'
import EmployeeTaskList from '@/components/EmployeeTaskList'
import EmployeeHeader from '@/components/EmployeeHeader'

export const dynamic = 'force-dynamic'

export default async function EmployeePortalPage() {
  const cookieStore = await cookies()
  const hireId = cookieStore.get('employee_session')?.value

  if (!hireId) redirect('/employee/login')

  const [hire, tasks] = await Promise.all([
    getNewHire(hireId),
    getOnboardingTasks(hireId),
  ])

  if (!hire) redirect('/employee/login')

  const completedCount = tasks.filter(t => t.status === 'Completed').length
  const progress = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0

  const daysUntilStart = Math.ceil(
    (new Date(hire.start_date + 'T00:00:00').getTime() - Date.now()) / (1000 * 60 * 60 * 24)
  )

  return (
    <div className="min-h-screen bg-slate-50">
      <EmployeeHeader name={hire.preferred_name ?? hire.full_name} />

      <main className="max-w-3xl mx-auto px-4 py-8">
        {/* Welcome banner */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-500 rounded-2xl p-6 text-white mb-6">
          <p className="text-blue-100 text-sm font-medium mb-1">Welcome to the team! 👋</p>
          <h1 className="text-2xl font-bold">
            Hi, {hire.preferred_name ?? hire.full_name}!
          </h1>
          <p className="text-blue-100 text-sm mt-1">
            {hire.position} · {hire.department}
          </p>
          <div className="mt-4 flex flex-wrap gap-4 text-sm">
            <div className="bg-white/20 rounded-lg px-3 py-2">
              <div className="text-blue-100 text-xs">Start Date</div>
              <div className="font-semibold">
                {new Date(hire.start_date + 'T00:00:00').toLocaleDateString('en-US', {
                  month: 'long', day: 'numeric', year: 'numeric',
                })}
              </div>
            </div>
            {daysUntilStart > 0 && (
              <div className="bg-white/20 rounded-lg px-3 py-2">
                <div className="text-blue-100 text-xs">Days Until Start</div>
                <div className="font-semibold">{daysUntilStart} days</div>
              </div>
            )}
            {hire.manager_name && (
              <div className="bg-white/20 rounded-lg px-3 py-2">
                <div className="text-blue-100 text-xs">Your Manager</div>
                <div className="font-semibold">{hire.manager_name}</div>
              </div>
            )}
            <div className="bg-white/20 rounded-lg px-3 py-2">
              <div className="text-blue-100 text-xs">Country</div>
              <div className="font-semibold">
                {hire.country === 'Korea' ? '🇰🇷' : '🇯🇵'} {hire.country}
              </div>
            </div>
          </div>
        </div>

        {/* Status info */}
        {progress === 100 ? (
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-5 py-4 text-emerald-700 text-sm font-medium mb-6 flex items-center gap-2">
            🎉 All onboarding tasks are complete. You&apos;re all set!
          </div>
        ) : (
          <div className="bg-blue-50 border border-blue-100 rounded-xl px-5 py-4 text-blue-700 text-sm mb-6">
            <span className="font-semibold">Your action needed:</span> Tasks labeled{' '}
            <span className="inline-flex items-center px-1.5 py-0.5 rounded text-xs border bg-teal-50 text-teal-700 border-teal-100 font-medium">
              Employee
            </span>{' '}
            require your input. Please complete them before your start date.
          </div>
        )}

        {/* Task checklist */}
        <EmployeeTaskList initialTasks={tasks} hireId={hire.id} />
      </main>
    </div>
  )
}
