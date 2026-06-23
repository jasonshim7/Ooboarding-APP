import Sidebar from '@/components/Sidebar'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      {/* Offset main content by sidebar width */}
      <main className="flex-1 ml-60 min-h-screen bg-slate-50">
        {children}
      </main>
    </div>
  )
}
