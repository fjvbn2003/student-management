export default function AttendancePage() {
  const today = new Date().toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">출결 관리</h2>
          <p className="text-gray-500 mt-1">{today}</p>
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
          출결 저장
        </button>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {[
          { label: '출석', count: 0, color: 'text-green-700 bg-green-50' },
          { label: '결석', count: 0, color: 'text-red-700 bg-red-50' },
          { label: '지각', count: 0, color: 'text-yellow-700 bg-yellow-50' },
          { label: '조퇴', count: 0, color: 'text-orange-700 bg-orange-50' },
        ].map((item) => (
          <div key={item.label} className="bg-white rounded-xl border border-gray-200 p-4 text-center">
            <p className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${item.color} mb-2`}>
              {item.label}
            </p>
            <p className="text-3xl font-bold text-gray-900">{item.count}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-gray-200">
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <h3 className="font-semibold text-gray-900">학생별 출결 입력</h3>
          <div className="flex gap-2 text-xs">
            {['출석', '결석', '지각', '조퇴', '공결'].map((status) => (
              <span key={status} className="px-2 py-1 bg-gray-100 rounded text-gray-600">{status}</span>
            ))}
          </div>
        </div>
        <div className="p-8 text-center text-gray-400">
          <p className="text-4xl mb-3">✅</p>
          <p className="font-medium">학생 데이터를 불러오는 중...</p>
          <p className="text-sm mt-1">Supabase 연결 후 출결 입력 화면이 표시됩니다</p>
        </div>
      </div>
    </div>
  )
}
