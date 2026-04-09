export default function DashboardPage() {
  const stats = [
    { label: '전체 학생', value: '-', icon: '👨‍🎓', color: 'bg-blue-50 text-blue-700' },
    { label: '오늘 출석', value: '-', icon: '✅', color: 'bg-green-50 text-green-700' },
    { label: '오늘 결석', value: '-', icon: '❌', color: 'bg-red-50 text-red-700' },
    { label: '이번 달 상담', value: '-', icon: '💬', color: 'bg-purple-50 text-purple-700' },
  ]

  const quickLinks = [
    { href: '/students', label: '학생 정보 관리', desc: '학생 목록 조회 및 관리', icon: '👨‍🎓' },
    { href: '/attendance', label: '출결 입력', desc: '오늘의 출결 현황 입력', icon: '✅' },
    { href: '/counseling', label: '상담 기록', desc: '상담 내용 기록 및 조회', icon: '💬' },
    { href: '/tasks', label: '업무 관리', desc: '할 일 및 업무 목록', icon: '📋' },
    { href: '/schedule', label: '시간표 확인', desc: '주간 시간표 조회', icon: '📅' },
    { href: '/seating', label: '자리 배치', desc: '교실 자리 배치 관리', icon: '🪑' },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">대시보드</h2>
        <p className="text-gray-500 mt-1">오늘의 현황을 확인하세요</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl border border-gray-200 p-5">
            <div className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-sm font-medium ${stat.color} mb-3`}>
              <span>{stat.icon}</span>
              {stat.label}
            </div>
            <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
          </div>
        ))}
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-3">빠른 이동</h3>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
          {quickLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="bg-white rounded-xl border border-gray-200 p-4 hover:border-blue-300 hover:shadow-sm transition-all"
            >
              <span className="text-2xl">{link.icon}</span>
              <p className="font-semibold text-gray-900 mt-2">{link.label}</p>
              <p className="text-sm text-gray-500 mt-0.5">{link.desc}</p>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
