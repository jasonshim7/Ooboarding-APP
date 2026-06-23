'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ChevronLeft, Sparkles } from 'lucide-react'
import type { Country, EmploymentType } from '@/lib/types'

const INITIAL = {
  full_name: '',
  preferred_name: '',
  country: 'Korea' as Country,
  email: '',
  position: '',
  department: '',
  manager_name: '',
  start_date: '',
  employment_type: 'Full-time' as EmploymentType,
  notes: '',
}

const inputCls = 'w-full border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder:text-slate-400 transition'
const labelCls = 'block text-sm font-medium text-slate-700 mb-1.5'

export default function AddNewHirePage() {
  const router = useRouter()
  const [form, setForm] = useState(INITIAL)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function set(field: keyof typeof INITIAL, value: string) {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const res = await fetch('/api/new-hires', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })

    const data = await res.json()
    if (!res.ok) {
      setError(data.error ?? 'Failed to create new hire')
      setLoading(false)
      return
    }
    router.push(`/new-hires/${data.id}`)
  }

  return (
    <div className="p-8 max-w-3xl">
      {/* Header */}
      <Link href="/new-hires" className="inline-flex items-center gap-1 text-sm text-slate-400 hover:text-slate-600 mb-6 transition-colors">
        <ChevronLeft size={14} /> New Hires
      </Link>
      <h1 className="text-2xl font-bold text-slate-900">Add New Hire</h1>
      <div className="flex items-center gap-2 mt-1.5 mb-7">
        <Sparkles size={14} className="text-blue-500" />
        <p className="text-sm text-slate-500">
          Onboarding tasks are auto-generated based on the selected country.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-sm flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
            {error}
          </div>
        )}

        {/* Personal Information */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/60">
            <h2 className="text-sm font-semibold text-slate-800">Personal Information</h2>
          </div>
          <div className="p-6 grid grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Full Name <span className="text-red-400">*</span></label>
              <input type="text" required value={form.full_name} onChange={e => set('full_name', e.target.value)} className={inputCls} placeholder="Kim Jisoo" />
            </div>
            <div>
              <label className={labelCls}>Preferred Name</label>
              <input type="text" value={form.preferred_name} onChange={e => set('preferred_name', e.target.value)} className={inputCls} placeholder="Jisoo" />
            </div>
            <div>
              <label className={labelCls}>Work Email <span className="text-red-400">*</span></label>
              <input type="email" required value={form.email} onChange={e => set('email', e.target.value)} className={inputCls} placeholder="jisoo@company.com" />
            </div>
            <div>
              <label className={labelCls}>Country <span className="text-red-400">*</span></label>
              <select required value={form.country} onChange={e => set('country', e.target.value as Country)} className={inputCls}>
                <option value="Korea">🇰🇷 Korea</option>
                <option value="Japan">🇯🇵 Japan</option>
              </select>
            </div>
          </div>
        </div>

        {/* Job Details */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/60">
            <h2 className="text-sm font-semibold text-slate-800">Job Details</h2>
          </div>
          <div className="p-6 grid grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Job Title <span className="text-red-400">*</span></label>
              <input type="text" required value={form.position} onChange={e => set('position', e.target.value)} className={inputCls} placeholder="Software Engineer" />
            </div>
            <div>
              <label className={labelCls}>Department <span className="text-red-400">*</span></label>
              <input type="text" required value={form.department} onChange={e => set('department', e.target.value)} className={inputCls} placeholder="Engineering" />
            </div>
            <div>
              <label className={labelCls}>Manager Name</label>
              <input type="text" value={form.manager_name} onChange={e => set('manager_name', e.target.value)} className={inputCls} placeholder="Park Minjun" />
            </div>
            <div>
              <label className={labelCls}>Employment Type <span className="text-red-400">*</span></label>
              <select required value={form.employment_type} onChange={e => set('employment_type', e.target.value as EmploymentType)} className={inputCls}>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
              </select>
            </div>
            <div>
              <label className={labelCls}>Start Date <span className="text-red-400">*</span></label>
              <input type="date" required value={form.start_date} onChange={e => set('start_date', e.target.value)} className={inputCls} />
            </div>
          </div>
        </div>

        {/* Notes */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/60">
            <h2 className="text-sm font-semibold text-slate-800">Notes</h2>
          </div>
          <div className="p-6">
            <textarea
              value={form.notes}
              onChange={e => set('notes', e.target.value)}
              rows={3}
              className={`${inputCls} resize-none`}
              placeholder="Any additional notes about this hire…"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 pt-1">
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold rounded-lg px-6 py-2.5 text-sm transition-colors shadow-sm"
          >
            {loading ? 'Creating…' : 'Create New Hire'}
          </button>
          <Link href="/new-hires" className="text-sm text-slate-500 hover:text-slate-700 px-4 py-2.5 transition-colors">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  )
}
