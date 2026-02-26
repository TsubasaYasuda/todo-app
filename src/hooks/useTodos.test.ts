import { renderHook, act } from '@testing-library/react'
import { useTodos } from './useTodos'

const STORAGE_KEY = 'todo-app-todos'

beforeEach(() => {
  localStorage.clear()
})

describe('addTodo', () => {
  it('テキストを追加できる', () => {
    const { result } = renderHook(() => useTodos())
    act(() => {
      result.current.addTodo('タスク1', 'medium')
    })
    expect(result.current.todos).toHaveLength(1)
    expect(result.current.todos[0].text).toBe('タスク1')
    expect(result.current.todos[0].priority).toBe('medium')
    expect(result.current.todos[0].completed).toBe(false)
  })

  it('空文字は無視される', () => {
    const { result } = renderHook(() => useTodos())
    act(() => {
      result.current.addTodo('', 'medium')
    })
    expect(result.current.todos).toHaveLength(0)
  })

  it('スペースのみは無視される', () => {
    const { result } = renderHook(() => useTodos())
    act(() => {
      result.current.addTodo('   ', 'medium')
    })
    expect(result.current.todos).toHaveLength(0)
  })

  it('前後のスペースをtrimして追加される', () => {
    const { result } = renderHook(() => useTodos())
    act(() => {
      result.current.addTodo('  タスク  ', 'medium')
    })
    expect(result.current.todos[0].text).toBe('タスク')
  })

  it('新しいタスクはリストの先頭に追加される', () => {
    const { result } = renderHook(() => useTodos())
    act(() => {
      result.current.addTodo('タスク1', 'medium')
    })
    act(() => {
      result.current.addTodo('タスク2', 'high')
    })
    expect(result.current.todos[0].text).toBe('タスク2')
    expect(result.current.todos[1].text).toBe('タスク1')
  })

  it('localStorageに保存される', () => {
    const { result } = renderHook(() => useTodos())
    act(() => {
      result.current.addTodo('タスク1', 'low')
    })
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY)!) as { text: string }[]
    expect(stored).toHaveLength(1)
    expect(stored[0].text).toBe('タスク1')
  })
})

describe('toggleTodo', () => {
  it('未完了→完了になる', () => {
    const { result } = renderHook(() => useTodos())
    act(() => {
      result.current.addTodo('タスク1', 'medium')
    })
    const id = result.current.todos[0].id
    act(() => {
      result.current.toggleTodo(id)
    })
    expect(result.current.todos[0].completed).toBe(true)
  })

  it('完了→未完了になる', () => {
    const { result } = renderHook(() => useTodos())
    act(() => {
      result.current.addTodo('タスク1', 'medium')
    })
    const id = result.current.todos[0].id
    act(() => {
      result.current.toggleTodo(id)
    })
    act(() => {
      result.current.toggleTodo(id)
    })
    expect(result.current.todos[0].completed).toBe(false)
  })

  it('他のタスクには影響しない', () => {
    const { result } = renderHook(() => useTodos())
    act(() => {
      result.current.addTodo('タスク1', 'medium')
    })
    act(() => {
      result.current.addTodo('タスク2', 'high')
    })
    const id = result.current.todos[0].id
    act(() => {
      result.current.toggleTodo(id)
    })
    expect(result.current.todos[1].completed).toBe(false)
  })
})

describe('deleteTodo', () => {
  it('指定したIDのタスクが削除される', () => {
    const { result } = renderHook(() => useTodos())
    act(() => {
      result.current.addTodo('タスク1', 'medium')
    })
    const id = result.current.todos[0].id
    act(() => {
      result.current.deleteTodo(id)
    })
    expect(result.current.todos).toHaveLength(0)
  })

  it('存在しないIDを指定しても変化しない', () => {
    const { result } = renderHook(() => useTodos())
    act(() => {
      result.current.addTodo('タスク1', 'medium')
    })
    act(() => {
      result.current.deleteTodo('non-existent-id')
    })
    expect(result.current.todos).toHaveLength(1)
  })
})

describe('editTodo', () => {
  it('テキストを更新できる', () => {
    const { result } = renderHook(() => useTodos())
    act(() => {
      result.current.addTodo('旧テキスト', 'medium')
    })
    const id = result.current.todos[0].id
    act(() => {
      result.current.editTodo(id, '新テキスト')
    })
    expect(result.current.todos[0].text).toBe('新テキスト')
  })

  it('空文字では更新されない', () => {
    const { result } = renderHook(() => useTodos())
    act(() => {
      result.current.addTodo('旧テキスト', 'medium')
    })
    const id = result.current.todos[0].id
    act(() => {
      result.current.editTodo(id, '')
    })
    expect(result.current.todos[0].text).toBe('旧テキスト')
  })

  it('スペースのみでは更新されない', () => {
    const { result } = renderHook(() => useTodos())
    act(() => {
      result.current.addTodo('旧テキスト', 'medium')
    })
    const id = result.current.todos[0].id
    act(() => {
      result.current.editTodo(id, '   ')
    })
    expect(result.current.todos[0].text).toBe('旧テキスト')
  })

  it('前後のスペースをtrimして更新される', () => {
    const { result } = renderHook(() => useTodos())
    act(() => {
      result.current.addTodo('旧テキスト', 'medium')
    })
    const id = result.current.todos[0].id
    act(() => {
      result.current.editTodo(id, '  新テキスト  ')
    })
    expect(result.current.todos[0].text).toBe('新テキスト')
  })
})

describe('clearCompleted', () => {
  it('完了済みのタスクが削除される', () => {
    const { result } = renderHook(() => useTodos())
    act(() => {
      result.current.addTodo('タスク1', 'medium')
    })
    act(() => {
      result.current.addTodo('タスク2', 'high')
    })
    // todos[0] はタスク2 (最後に追加されたので先頭)
    const id = result.current.todos[0].id
    act(() => {
      result.current.toggleTodo(id)
    })
    act(() => {
      result.current.clearCompleted()
    })
    expect(result.current.todos).toHaveLength(1)
    expect(result.current.todos[0].text).toBe('タスク1')
  })

  it('未完了のタスクは残る', () => {
    const { result } = renderHook(() => useTodos())
    act(() => {
      result.current.addTodo('未完了タスク', 'medium')
    })
    act(() => {
      result.current.clearCompleted()
    })
    expect(result.current.todos).toHaveLength(1)
  })
})

describe('フィルタリング', () => {
  function setupTwoTodos() {
    const { result } = renderHook(() => useTodos())
    act(() => { result.current.addTodo('タスク1', 'medium') })
    act(() => { result.current.addTodo('タスク2', 'high') })
    // todos[0] はタスク2 (先頭)
    const firstId = result.current.todos[0].id
    act(() => { result.current.toggleTodo(firstId) })
    // タスク2=completed, タスク1=active
    return result
  }

  it("'all'フィルターですべてのタスクが表示される", () => {
    const result = setupTwoTodos()
    act(() => { result.current.setFilter('all') })
    expect(result.current.todos).toHaveLength(2)
  })

  it("'active'フィルターで未完了タスクのみ表示される", () => {
    const result = setupTwoTodos()
    act(() => { result.current.setFilter('active') })
    expect(result.current.todos).toHaveLength(1)
    expect(result.current.todos[0].completed).toBe(false)
  })

  it("'completed'フィルターで完了済みタスクのみ表示される", () => {
    const result = setupTwoTodos()
    act(() => { result.current.setFilter('completed') })
    expect(result.current.todos).toHaveLength(1)
    expect(result.current.todos[0].completed).toBe(true)
  })
})

describe('カウント', () => {
  it('activeCount・completedCount・totalCountが正確な値を返す', () => {
    const { result } = renderHook(() => useTodos())
    act(() => { result.current.addTodo('タスク1', 'medium') })
    act(() => { result.current.addTodo('タスク2', 'high') })
    act(() => { result.current.addTodo('タスク3', 'low') })
    // todos[0] はタスク3 (先頭)
    act(() => { result.current.toggleTodo(result.current.todos[0].id) })
    expect(result.current.totalCount).toBe(3)
    expect(result.current.activeCount).toBe(2)
    expect(result.current.completedCount).toBe(1)
  })
})

describe('localStorage', () => {
  it('初期化時にlocalStorageからデータを読み込む', () => {
    const initialTodos = [
      { id: '1', text: '保存済みタスク', completed: false, priority: 'medium', createdAt: Date.now() },
    ]
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialTodos))
    const { result } = renderHook(() => useTodos())
    expect(result.current.todos).toHaveLength(1)
    expect(result.current.todos[0].text).toBe('保存済みタスク')
  })

  it('不正なJSONは空配列で初期化される', () => {
    localStorage.setItem(STORAGE_KEY, 'invalid json{{{')
    const { result } = renderHook(() => useTodos())
    expect(result.current.todos).toHaveLength(0)
  })
})
