import type { FilterStatus } from '../types'

interface FilterBarProps {
  filter: FilterStatus
  onFilterChange: (filter: FilterStatus) => void
  activeCount: number
  completedCount: number
  totalCount: number
  onClearCompleted: () => void
}

const FILTERS: { value: FilterStatus; label: string }[] = [
  { value: 'all', label: 'すべて' },
  { value: 'active', label: '未完了' },
  { value: 'completed', label: '完了' },
]

export function FilterBar({
  filter,
  onFilterChange,
  activeCount,
  completedCount,
  totalCount,
  onClearCompleted,
}: FilterBarProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      {/* フィルタータブ */}
      <div className="flex items-center gap-1 bg-slate-100/80 p-1 rounded-xl">
        {FILTERS.map(f => (
          <button
            key={f.value}
            onClick={() => onFilterChange(f.value)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200
                        ${filter === f.value
                          ? 'bg-white text-violet-600 shadow-sm'
                          : 'text-slate-500 hover:text-slate-700'
                        }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* 統計 & クリアボタン */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span>
            <span className="font-semibold text-violet-600">{activeCount}</span> 件未完了
          </span>
          {completedCount > 0 && (
            <span>
              / <span className="font-semibold text-emerald-500">{completedCount}</span> 件完了
            </span>
          )}
          <span className="text-slate-300">|</span>
          <span>計 {totalCount} 件</span>
        </div>

        {completedCount > 0 && (
          <button
            onClick={onClearCompleted}
            className="text-xs text-slate-400 hover:text-rose-500 transition-colors duration-200 underline underline-offset-2"
          >
            完了を削除
          </button>
        )}
      </div>
    </div>
  )
}
