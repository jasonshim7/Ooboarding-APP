'use client'

import { useRouter } from 'next/navigation'

export default function EmployeeHeader({ name }: { name: string }) {
  const router = useRouter()

  async function handleLogout() {
    await fetch('/api/employee/logout', { method: 'POST' })
    router.push('/employee/login')
    router.refresh()
  }

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
      <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center text-white text-xs font-bold">
            HR
          </div>
          <span className="text-sm font-semibold text-slate-700">Onboarding Portal</span>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-sm text-slate-500 hidden sm:block">
            Signed in as <span className="font-medium text-slate-700">{name}</span>
          </span>
          <button
            onClick={handleLogout}
            className="text-xs text-slate-400 hover:text-slate-600 border border-slate-200 rounded-lg px-3 py-1.5 transition-colors hover:bg-slate-50"
          >
            Sign Out
          </button>
        </div>
      </div>
    </header>
  )
}
