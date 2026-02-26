import { TodoInput } from './components/TodoInput'
import { TodoList } from './components/TodoList'
import { FilterBar } from './components/FilterBar'
import { useTodos } from './hooks/useTodos'

export default function App() {
  const {
    todos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    activeCount,
    completedCount,
    totalCount,
  } = useTodos()

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-indigo-50 to-sky-50 px-4 py-12">
      <div className="mx-auto w-full max-w-2xl">

        {/* ヘッダー */}
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-violet-600 to-indigo-500 bg-clip-text text-transparent tracking-tight">
            TODO
          </h1>
          <p className="mt-1 text-sm text-slate-400">シンプルなタスク管理</p>
        </header>

        {/* メインカード */}
        <div className="rounded-2xl border border-slate-200/60 bg-white/60 backdrop-blur-sm shadow-xl shadow-slate-200/50 p-6 flex flex-col gap-5">

          {/* 入力フォーム */}
          <TodoInput onAdd={addTodo} />

          {/* フィルター & 統計 */}
          {totalCount > 0 && (
            <FilterBar
              filter={filter}
              onFilterChange={setFilter}
              activeCount={activeCount}
              completedCount={completedCount}
              totalCount={totalCount}
              onClearCompleted={clearCompleted}
            />
          )}

          {/* タスクリスト */}
          <TodoList
            todos={todos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onEdit={editTodo}
          />
        </div>

        <p className="mt-6 text-center text-xs text-slate-300">
          タスクはブラウザに自動保存されます
        </p>
      </div>
    </div>
  )
}
