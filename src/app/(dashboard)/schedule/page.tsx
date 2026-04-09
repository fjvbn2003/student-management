const DAYS = ['월', '화', '수', '목', '금']
const PERIODS = [1, 2, 3, 4, 5, 6, 7]

export default function SchedulePage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">시간표</h2>
          <p className="text-gray-500 mt-1">주간 시간표를 확인하고 관리하세요</p>
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
          시간표 편집
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-4 py-3 text-sm font-medium text-gray-500 text-center border-b border-gray-200 w-16">교시</th>
              {DAYS.map((day) => (
                <th key={day} className="px-4 py-3 text-sm font-medium text-gray-700 text-center border-b border-gray-200">
                  {day}요일
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PERIODS.map((period) => (
              <tr key={period} className="border-b border-gray-100 last:border-0">
                <td className="px-4 py-4 text-sm font-medium text-gray-500 text-center bg-gray-50">
                  {period}교시
                </td>
                {DAYS.map((day) => (
                  <td key={day} className="px-4 py-4 text-sm text-gray-400 text-center hover:bg-gray-50 transition-colors cursor-pointer">
                    -
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
