export default function SeatingPage() {
  const rows = 6
  const cols = 6

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">자리 배치</h2>
          <p className="text-gray-500 mt-1">교실 자리 배치를 관리하세요</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors">
            자동 배치
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
            저장
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex justify-center mb-6">
          <div className="px-8 py-2 bg-gray-100 rounded-lg text-sm font-medium text-gray-600">
            칠판 (앞)
          </div>
        </div>
        <div
          className="grid gap-2 mx-auto"
          style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`, maxWidth: `${cols * 80}px` }}
        >
          {Array.from({ length: rows * cols }).map((_, idx) => (
            <div
              key={idx}
              className="h-16 border-2 border-dashed border-gray-200 rounded-lg flex items-center justify-center text-xs text-gray-400 hover:border-blue-300 hover:bg-blue-50 transition-colors cursor-pointer"
            >
              {idx + 1}번
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
