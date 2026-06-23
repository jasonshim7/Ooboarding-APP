'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { LayoutDashboard, Users, ClipboardList, Settings, LogOut } from 'lucide-react'

const NAV = [
  { label: 'Dashboard',      href: '/dashboard',      Icon: LayoutDashboard },
  { label: 'New Hires',      href: '/new-hires',      Icon: Users },
  { label: 'Task Templates', href: '/task-templates', Icon: ClipboardList },
  { label: 'Settings',       href: '/settings',       Icon: Settings },
]

export default function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/login')
    router.refresh()
  }

  return (
    <aside className="w-60 bg-slate-950 flex flex-col min-h-screen fixed left-0 top-0 z-10">
      {/* Brand */}
      <div className="px-4 py-5 border-b border-slate-800/80">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center shrink-0 shadow-sm">
            <span className="text-white text-xs font-bold tracking-tight">HR</span>
          </div>
          <div>
            <p className="text-white font-semibold text-sm leading-tight">HR Onboarding</p>
            <p className="text-slate-500 text-xs mt-0.5">Korea &amp; Japan</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-5 space-y-0.5">
        {NAV.map(({ label, href, Icon }) => {
          const active = pathname === href || pathname.startsWith(href + '/')
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                active
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:bg-slate-800/70 hover:text-slate-100'
              }`}
            >
              <Icon
                size={16}
                className={active ? 'text-blue-200' : 'text-slate-500'}
                strokeWidth={active ? 2.5 : 2}
              />
              {label}
            </Link>
          )
        })}
      </nav>

      {/* Sign out */}
      <div className="px-3 pb-5 pt-3 border-t border-slate-800/80">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 w-full rounded-lg text-sm font-medium text-slate-400 hover:bg-slate-800/70 hover:text-slate-100 transition-colors"
        >
          <LogOut size={16} className="text-slate-500" />
          Sign Out
        </button>
      </div>
    </aside>
  )
}
