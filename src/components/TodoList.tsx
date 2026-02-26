import { ClipboardList } from 'lucide-react'
import { TodoItem } from './TodoItem'
import type { Todo } from '../types'

interface TodoListProps {
  todos: Todo[]
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onEdit: (id: string, text: string) => void
}

export function TodoList({ todos, onToggle, onDelete, onEdit }: TodoListProps) {
  if (todos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-slate-300">
        <ClipboardList size={56} strokeWidth={1} />
        <p className="mt-4 text-sm font-medium">タスクがありません</p>
        <p className="mt-1 text-xs">上のフォームから追加してみましょう</p>
      </div>
    )
  }

  return (
    <ul className="flex flex-col gap-2">
      {todos.map(todo => (
        <li key={todo.id}>
          <TodoItem
            todo={todo}
            onToggle={onToggle}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        </li>
      ))}
    </ul>
  )
}
