'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navItems = [
  { href: '/dashboard', label: '대시보드', icon: '🏠' },
  { href: '/students', label: '학생 정보', icon: '👨‍🎓' },
  { href: '/schedule', label: '시간표', icon: '📅' },
  { href: '/seating', label: '자리 배치', icon: '🪑' },
  { href: '/attendance', label: '출결 관리', icon: '✅' },
  { href: '/counseling', label: '상담 기록', icon: '💬' },
  { href: '/tasks', label: '업무 관리', icon: '📋' },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 min-h-screen bg-white border-r border-gray-200 flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <h1 className="text-xl font-bold text-gray-900">학생 관리 시스템</h1>
        <p className="text-sm text-gray-500 mt-1">선생님을 위한 스마트 관리</p>
      </div>
      <nav className="flex-1 p-4">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <span>{item.icon}</span>
                  {item.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </aside>
  )
}
