'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Shield } from 'lucide-react'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })
    if (res.ok) {
      router.push('/dashboard')
      router.refresh()
    } else {
      const data = await res.json()
      setError(data.error ?? 'Login failed')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Left panel */}
      <div className="hidden lg:flex w-1/2 bg-slate-950 flex-col justify-between p-12">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center">
            <span className="text-white text-xs font-bold">HR</span>
          </div>
          <span className="text-white font-semibold text-sm">HR Onboarding Portal</span>
        </div>
        <div>
          <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
            Manage onboarding tasks for new hires in Korea and Japan — from document collection to first-day setup.
          </p>
          <div className="flex gap-6 mt-8">
            <div>
              <p className="text-white text-2xl font-bold">🇰🇷</p>
              <p className="text-slate-400 text-xs mt-1">Korea</p>
            </div>
            <div>
              <p className="text-white text-2xl font-bold">🇯🇵</p>
              <p className="text-slate-400 text-xs mt-1">Japan</p>
            </div>
          </div>
        </div>
        <p className="text-slate-600 text-xs">HR Admin Portal · Internal Use Only</p>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center px-6">
        <div className="w-full max-w-sm">
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center">
              <span className="text-white text-xs font-bold">HR</span>
            </div>
            <span className="font-semibold text-slate-800 text-sm">HR Onboarding Portal</span>
          </div>

          <div className="flex items-center gap-2 mb-1">
            <Shield size={18} className="text-slate-400" />
            <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">Admin Access</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 mb-1">Sign in</h1>
          <p className="text-slate-500 text-sm mb-7">Access the HR management portal</p>

          <form onSubmit={handleLogin} className="space-y-4">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-sm flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Email address</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                autoFocus
                placeholder="admin@hr.com"
                className="w-full border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder:text-slate-400 transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Password</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="w-full border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder:text-slate-400 transition"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold rounded-lg px-4 py-2.5 text-sm transition-colors shadow-sm mt-1"
            >
              {loading ? 'Signing in…' : 'Sign In'}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-slate-100">
            <p className="text-xs text-slate-400 text-center">
              New employee?{' '}
              <a href="/employee/login" className="text-blue-600 hover:underline font-medium">
                Access employee portal →
              </a>
            </p>
          </div>

          <p className="text-xs text-slate-300 text-center mt-4">
            Default: admin@hr.com / admin123
          </p>
        </div>
      </div>
    </div>
  )
}
