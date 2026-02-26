import { useState, useRef, useEffect } from 'react'
import { Trash2, Pencil, Check, X } from 'lucide-react'
import type { Todo } from '../types'

interface TodoItemProps {
  todo: Todo
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onEdit: (id: string, text: string) => void
}

const PRIORITY_STYLES = {
  low: {
    badge: 'bg-sky-100 text-sky-600 border-sky-200',
    bar: 'bg-sky-400',
    label: '低',
  },
  medium: {
    badge: 'bg-amber-100 text-amber-600 border-amber-200',
    bar: 'bg-amber-400',
    label: '中',
  },
  high: {
    badge: 'bg-rose-100 text-rose-600 border-rose-200',
    bar: 'bg-rose-400',
    label: '高',
  },
}

export function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus()
      inputRef.current?.select()
    }
  }, [isEditing])

  const handleEditSave = () => {
    if (editText.trim()) {
      onEdit(todo.id, editText)
    } else {
      setEditText(todo.text)
    }
    setIsEditing(false)
  }

  const handleEditCancel = () => {
    setEditText(todo.text)
    setIsEditing(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleEditSave()
    if (e.key === 'Escape') handleEditCancel()
  }

  const priority = PRIORITY_STYLES[todo.priority]

  return (
    <div
      className={`group flex items-center gap-3 p-4 rounded-xl border
                  bg-white/80 backdrop-blur-sm shadow-sm
                  transition-all duration-200 hover:shadow-md
                  ${todo.completed
                    ? 'border-slate-100 opacity-60'
                    : 'border-slate-200 hover:border-slate-300'
                  }`}
    >
      {/* 優先度バー */}
      <div className={`w-1 h-10 rounded-full flex-shrink-0 ${priority.bar}`} />

      {/* チェックボックス */}
      <button
        onClick={() => onToggle(todo.id)}
        className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center
                    transition-all duration-200
                    ${todo.completed
                      ? 'bg-violet-500 border-violet-500 text-white'
                      : 'border-slate-300 hover:border-violet-400'
                    }`}
      >
        {todo.completed && <Check size={13} strokeWidth={3} />}
      </button>

      {/* テキスト / 編集フォーム */}
      <div className="flex-1 min-w-0">
        {isEditing ? (
          <input
            ref={inputRef}
            value={editText}
            onChange={e => setEditText(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={handleEditSave}
            className="w-full text-sm text-slate-800 bg-transparent border-b-2 border-violet-400
                       focus:outline-none py-0.5"
          />
        ) : (
          <span
            className={`text-sm leading-relaxed break-words
                        ${todo.completed ? 'line-through text-slate-400' : 'text-slate-700'}`}
          >
            {todo.text}
          </span>
        )}
      </div>

      {/* 優先度バッジ */}
      <span className={`flex-shrink-0 text-xs px-2 py-0.5 rounded-full border font-medium ${priority.badge}`}>
        {priority.label}
      </span>

      {/* アクションボタン */}
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
        {isEditing ? (
          <>
            <button
              onClick={handleEditSave}
              className="p-1.5 rounded-lg text-emerald-500 hover:bg-emerald-50 transition-colors"
              title="保存"
            >
              <Check size={15} />
            </button>
            <button
              onClick={handleEditCancel}
              className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 transition-colors"
              title="キャンセル"
            >
              <X size={15} />
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setIsEditing(true)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-violet-500 hover:bg-violet-50 transition-colors"
              title="編集"
            >
              <Pencil size={15} />
            </button>
            <button
              onClick={() => onDelete(todo.id)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-colors"
              title="削除"
            >
              <Trash2 size={15} />
            </button>
          </>
        )}
      </div>
    </div>
  )
}
