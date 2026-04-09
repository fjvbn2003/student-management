export default function CounselingPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">상담 기록</h2>
          <p className="text-gray-500 mt-1">학생 상담 내용을 기록하고 조회하세요</p>
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
          상담 기록 추가
        </button>
      </div>

      <div className="flex gap-2">
        {['전체', '학업', '진로', '개인', '가정', '기타'].map((type) => (
          <button
            key={type}
            className="px-3 py-1.5 text-sm rounded-full border border-gray-200 text-gray-600 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 transition-colors"
          >
            {type}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-gray-200">
        <div className="p-8 text-center text-gray-400">
          <p className="text-4xl mb-3">💬</p>
          <p className="font-medium">상담 기록을 불러오는 중...</p>
          <p className="text-sm mt-1">Supabase 연결 후 상담 기록이 표시됩니다</p>
        </div>
      </div>
    </div>
  )
}
