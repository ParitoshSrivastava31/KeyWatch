'use client'

import { LogOut } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

interface UserSectionProps {
  email: string | null
  plan: string
}

export function UserSection({ email, plan }: UserSectionProps) {
  const router = useRouter()
  const supabase = createClient()

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push('/login')
    router.refresh()
  }

  return (
    <div className="p-3 border-t border-zinc-800">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs text-zinc-500 truncate max-w-[140px]">
          {email}
        </span>
        <span className={`ml-2 inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${
          plan === 'collector' ? 'bg-amber-900/50 text-amber-300 border-amber-700' :
          plan === 'enthusiast' ? 'bg-indigo-900/50 text-indigo-300 border-indigo-700' :
          'bg-zinc-800 text-zinc-400 border-zinc-700'
        }`}>
          {plan}
        </span>
      </div>
      <button
        onClick={handleSignOut}
        className="flex items-center gap-2 w-full px-3 py-2 text-sm text-zinc-400 hover:text-red-400 hover:bg-red-900/20 rounded-md transition-colors"
      >
        <LogOut className="w-4 h-4" />
        Sign out
      </button>
    </div>
  )
}
