import { ReactNode } from 'react'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { LayoutDashboard, ShoppingCart, Bell, Package, Settings, Keyboard } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import { UserSection } from '@/components/dashboard/user-section'

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/dashboard/tracker', label: 'GB Tracker', icon: ShoppingCart },
  { href: '/dashboard/alerts', label: 'Alerts', icon: Bell },
  { href: '/dashboard/collection', label: 'Collection', icon: Package },
  { href: '/dashboard/settings', label: 'Settings', icon: Settings },
]

interface DashboardLayoutProps {
  children: ReactNode
}

export default async function DashboardLayout({ children }: DashboardLayoutProps) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    redirect('/login')
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('user_id', user.id)
    .single()

  const { data: notifications } = await supabase
    .from('notifications')
    .select('id')
    .eq('user_id', user.id)
    .eq('read', false)

  const unreadCount = notifications?.length || 0

  return (
    <div className="flex min-h-screen bg-[#0a0a0a]">
      {/* Sidebar */}
      <aside className="w-[220px] fixed left-0 top-0 bottom-0 bg-[#0f0f0f] border-r border-zinc-800 flex flex-col">
        {/* Logo */}
        <div className="h-16 flex items-center px-4 border-b border-zinc-800">
          <Keyboard className="w-6 h-6 text-indigo-500 mr-2" />
          <span className="text-lg font-semibold text-zinc-100">KeyWatch</span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4 px-3">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-3 py-2 text-sm text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/50 rounded-md mb-1 transition-colors"
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </Link>
          ))}
        </nav>

        {/* User section */}
        <UserSection email={user.email ?? null} plan={profile?.plan || 'free'} />
      </aside>

      {/* Main content */}
      <div className="flex-1 ml-[220px]">
        {/* Top bar */}
        <header className="h-16 border-b border-zinc-800 flex items-center justify-between px-6 sticky top-0 bg-[#0a0a0a]/80 backdrop-blur-sm z-10">
          <div id="page-title" />
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 rounded-md transition-colors">
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-indigo-500 text-white text-xs font-medium rounded-full flex items-center justify-center">
                  {unreadCount > 99 ? '99+' : unreadCount}
                </span>
              )}
            </button>
          </div>
        </header>

        {/* Page content */}
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
