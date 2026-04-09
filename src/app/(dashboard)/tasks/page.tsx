export default function TasksPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">업무 관리</h2>
          <p className="text-gray-500 mt-1">학교 업무를 효율적으로 관리하세요</p>
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
          업무 추가
        </button>
      </div>

      <div className="flex gap-2">
        {['전체', '할 일', '진행 중', '완료', '취소'].map((status) => (
          <button
            key={status}
            className="px-3 py-1.5 text-sm rounded-full border border-gray-200 text-gray-600 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 transition-colors"
          >
            {status}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {[
          { title: '할 일', status: 'todo', color: 'border-t-gray-400' },
          { title: '진행 중', status: 'in_progress', color: 'border-t-blue-500' },
          { title: '완료', status: 'done', color: 'border-t-green-500' },
        ].map((col) => (
          <div key={col.status} className={`bg-white rounded-xl border border-gray-200 border-t-4 ${col.color}`}>
            <div className="p-4 border-b border-gray-100">
              <h3 className="font-semibold text-gray-900">{col.title}</h3>
            </div>
            <div className="p-4 min-h-32 text-center text-gray-400 text-sm">
              <p className="mt-6">업무가 없습니다</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
