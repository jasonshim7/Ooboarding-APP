import { Info, Database, Globe, Lock } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default function SettingsPage() {
  const adminEmail = process.env.AUTH_EMAIL ?? 'admin@hr.com'

  return (
    <div className="p-8 max-w-2xl">
      <div className="mb-7">
        <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
        <p className="text-slate-500 text-sm mt-0.5">Account and application configuration</p>
      </div>

      <div className="space-y-4">
        {/* Account */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/60 flex items-center gap-2">
            <Lock size={14} className="text-slate-500" />
            <h2 className="text-sm font-semibold text-slate-800">Account</h2>
          </div>
          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-slate-400 uppercase tracking-wide mb-1">Logged in as</p>
                <p className="text-sm font-semibold text-slate-800">{adminEmail}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-sm font-bold">
                {adminEmail[0].toUpperCase()}
              </div>
            </div>
            <div className="pt-3 border-t border-slate-100">
              <p className="text-xs text-slate-400 leading-relaxed">
                To change credentials, edit{' '}
                <code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs font-mono">.env.local</code>{' '}
                and restart the dev server.
              </p>
            </div>
          </div>
        </div>

        {/* Data Storage */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/60 flex items-center gap-2">
            <Database size={14} className="text-slate-500" />
            <h2 className="text-sm font-semibold text-slate-800">Data Storage</h2>
          </div>
          <div className="p-6 space-y-3">
            <div>
              <p className="text-xs font-medium text-slate-400 uppercase tracking-wide mb-1">Storage type</p>
              <p className="text-sm text-slate-700">Local JSON file</p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-400 uppercase tracking-wide mb-1">File path</p>
              <code className="text-sm bg-slate-100 px-2.5 py-1 rounded-lg font-mono text-slate-700 block">data/db.json</code>
            </div>
            <p className="text-xs text-slate-400 pt-1">
              Edit <code className="bg-slate-100 px-1 rounded font-mono">data/db.json</code> directly to manage task templates.
            </p>
          </div>
        </div>

        {/* Application */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/60 flex items-center gap-2">
            <Globe size={14} className="text-slate-500" />
            <h2 className="text-sm font-semibold text-slate-800">Application</h2>
          </div>
          <div className="p-6 space-y-3">
            <div className="flex gap-3">
              <div className="flex-1 bg-slate-50 rounded-lg p-3 border border-slate-100">
                <p className="text-lg mb-1">🇰🇷</p>
                <p className="text-sm font-semibold text-slate-700">Korea</p>
                <p className="text-xs text-slate-400 mt-0.5">10 task templates</p>
              </div>
              <div className="flex-1 bg-slate-50 rounded-lg p-3 border border-slate-100">
                <p className="text-lg mb-1">🇯🇵</p>
                <p className="text-sm font-semibold text-slate-700">Japan</p>
                <p className="text-xs text-slate-400 mt-0.5">11 task templates</p>
              </div>
            </div>
          </div>
        </div>

        {/* Version */}
        <div className="flex items-center gap-2 px-1 text-xs text-slate-400">
          <Info size={12} />
          HR Onboarding Portal · MVP v1.0 · Local mode
        </div>
      </div>
    </div>
  )
}
