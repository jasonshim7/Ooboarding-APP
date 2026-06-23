'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function EmployeeLoginPage() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const res = await fetch('/api/employee/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    })

    const data = await res.json()

    if (res.ok) {
      router.push('/employee/portal')
      router.refresh()
    } else {
      setError(data.error ?? 'Login failed')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-slate-100 px-4">
      {/* Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 w-full max-w-sm">
        {/* Logo area */}
        <div className="flex items-center gap-3 mb-7">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white text-lg font-bold shrink-0">
            HR
          </div>
          <div>
            <p className="font-semibold text-slate-900 text-sm leading-tight">Onboarding Portal</p>
            <p className="text-slate-400 text-xs">Employee Self-Service</p>
          </div>
        </div>

        <h1 className="text-xl font-bold text-slate-900 mb-1">Welcome</h1>
        <p className="text-slate-500 text-sm mb-6">
          Enter your work email to access your onboarding checklist.
        </p>

        <form onSubmit={handleLogin} className="space-y-4">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-sm">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Work Email
            </label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              autoFocus
              placeholder="you@company.com"
              className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-medium rounded-lg px-4 py-2.5 text-sm transition-colors"
          >
            {loading ? 'Checking…' : 'Access My Onboarding →'}
          </button>
        </form>
      </div>

      <p className="text-xs text-slate-400 mt-6">
        HR Admin?{' '}
        <a href="/login" className="text-blue-500 hover:underline">
          Sign in to the admin portal
        </a>
      </p>
    </div>
  )
}
