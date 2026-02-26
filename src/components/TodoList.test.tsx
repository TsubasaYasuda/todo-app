import { render, screen } from '@testing-library/react'
import { TodoList } from './TodoList'
import type { Todo } from '../types'

function makeTodo(id: string, text: string): Todo {
  return {
    id,
    text,
    completed: false,
    priority: 'medium',
    createdAt: Date.now(),
  }
}

describe('TodoList', () => {
  it('todos=[]のとき「タスクがありません」が表示される', () => {
    render(<TodoList todos={[]} onToggle={vi.fn()} onDelete={vi.fn()} onEdit={vi.fn()} />)
    expect(screen.getByText('タスクがありません')).toBeInTheDocument()
  })

  it('todos=[]でないとき空状態メッセージは表示されない', () => {
    const todos = [makeTodo('1', 'タスク1')]
    render(<TodoList todos={todos} onToggle={vi.fn()} onDelete={vi.fn()} onEdit={vi.fn()} />)
    expect(screen.queryByText('タスクがありません')).not.toBeInTheDocument()
  })

  it('各タスクのテキストが表示される', () => {
    const todos = [
      makeTodo('1', 'タスク1'),
      makeTodo('2', 'タスク2'),
      makeTodo('3', 'タスク3'),
    ]
    render(<TodoList todos={todos} onToggle={vi.fn()} onDelete={vi.fn()} onEdit={vi.fn()} />)
    expect(screen.getByText('タスク1')).toBeInTheDocument()
    expect(screen.getByText('タスク2')).toBeInTheDocument()
    expect(screen.getByText('タスク3')).toBeInTheDocument()
  })

  it('todosの件数分だけliがレンダリングされる', () => {
    const todos = [
      makeTodo('1', 'タスク1'),
      makeTodo('2', 'タスク2'),
    ]
    render(<TodoList todos={todos} onToggle={vi.fn()} onDelete={vi.fn()} onEdit={vi.fn()} />)
    expect(screen.getAllByRole('listitem')).toHaveLength(2)
  })
})
