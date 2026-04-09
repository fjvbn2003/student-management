export default function StudentsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">학생 정보</h2>
          <p className="text-gray-500 mt-1">학생 목록을 조회하고 관리하세요</p>
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
          학생 추가
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <input
            type="text"
            placeholder="이름, 학번으로 검색..."
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="p-8 text-center text-gray-400">
          <p className="text-4xl mb-3">👨‍🎓</p>
          <p className="font-medium">학생 데이터를 불러오는 중...</p>
          <p className="text-sm mt-1">Supabase 연결 후 학생 목록이 표시됩니다</p>
        </div>
      </div>
    </div>
  )
}
