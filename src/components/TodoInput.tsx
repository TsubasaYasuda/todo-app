import { useState, type FormEvent } from 'react'
import { Plus } from 'lucide-react'
import type { Priority } from '../types'

interface TodoInputProps {
  onAdd: (text: string, priority: Priority) => void
}

const PRIORITY_OPTIONS: { value: Priority; label: string; color: string }[] = [
  { value: 'low', label: '低', color: 'text-sky-500' },
  { value: 'medium', label: '中', color: 'text-amber-500' },
  { value: 'high', label: '高', color: 'text-rose-500' },
]

export function TodoInput({ onAdd }: TodoInputProps) {
  const [text, setText] = useState('')
  const [priority, setPriority] = useState<Priority>('medium')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!text.trim()) return
    onAdd(text, priority)
    setText('')
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="新しいタスクを入力..."
        className="flex-1 px-4 py-3 rounded-xl border border-slate-200 bg-white/70 backdrop-blur-sm
                   text-slate-800 placeholder-slate-400 text-sm
                   focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent
                   transition-all duration-200 shadow-sm"
      />
      <select
        value={priority}
        onChange={e => setPriority(e.target.value as Priority)}
        className="px-3 py-3 rounded-xl border border-slate-200 bg-white/70 backdrop-blur-sm
                   text-slate-700 text-sm
                   focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent
                   transition-all duration-200 shadow-sm cursor-pointer"
      >
        {PRIORITY_OPTIONS.map(opt => (
          <option key={opt.value} value={opt.value}>
            優先度: {opt.label}
          </option>
        ))}
      </select>
      <button
        type="submit"
        disabled={!text.trim()}
        className="flex items-center gap-1.5 px-4 py-3 rounded-xl
                   bg-gradient-to-r from-violet-500 to-indigo-500 text-white text-sm font-medium
                   hover:from-violet-600 hover:to-indigo-600
                   disabled:opacity-40 disabled:cursor-not-allowed
                   transition-all duration-200 shadow-md hover:shadow-lg active:scale-95"
      >
        <Plus size={18} />
        追加
      </button>
    </form>
  )
}
