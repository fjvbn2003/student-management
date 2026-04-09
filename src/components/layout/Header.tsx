'use client'

import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

export function Header() {
  const router = useRouter()
  const supabase = createClient()

  async function handleSignOut() {
    await supabase.auth.signOut()
    router.push('/login')
  }

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
      <div />
      <button
        onClick={handleSignOut}
        className="text-sm text-gray-600 hover:text-gray-900 font-medium"
      >
        로그아웃
      </button>
    </header>
  )
}
