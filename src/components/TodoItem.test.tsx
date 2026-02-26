import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TodoItem } from './TodoItem'
import type { Todo } from '../types'

function makeTodo(overrides?: Partial<Todo>): Todo {
  return {
    id: 'todo-1',
    text: 'テストタスク',
    completed: false,
    priority: 'medium',
    createdAt: Date.now(),
    ...overrides,
  }
}

describe('TodoItem', () => {
  it('テキストが表示される', () => {
    const todo = makeTodo({ text: '表示テスト' })
    render(<TodoItem todo={todo} onToggle={vi.fn()} onDelete={vi.fn()} onEdit={vi.fn()} />)
    expect(screen.getByText('表示テスト')).toBeInTheDocument()
  })

  it('低優先度(low)のバッジに「低」が表示される', () => {
    const todo = makeTodo({ priority: 'low' })
    render(<TodoItem todo={todo} onToggle={vi.fn()} onDelete={vi.fn()} onEdit={vi.fn()} />)
    expect(screen.getByText('低')).toBeInTheDocument()
  })

  it('中優先度(medium)のバッジに「中」が表示される', () => {
    const todo = makeTodo({ priority: 'medium' })
    render(<TodoItem todo={todo} onToggle={vi.fn()} onDelete={vi.fn()} onEdit={vi.fn()} />)
    expect(screen.getByText('中')).toBeInTheDocument()
  })

  it('高優先度(high)のバッジに「高」が表示される', () => {
    const todo = makeTodo({ priority: 'high' })
    render(<TodoItem todo={todo} onToggle={vi.fn()} onDelete={vi.fn()} onEdit={vi.fn()} />)
    expect(screen.getByText('高')).toBeInTheDocument()
  })

  it('完了済みタスクのテキストにline-throughクラスが付く', () => {
    const todo = makeTodo({ completed: true })
    render(<TodoItem todo={todo} onToggle={vi.fn()} onDelete={vi.fn()} onEdit={vi.fn()} />)
    expect(screen.getByText('テストタスク')).toHaveClass('line-through')
  })

  it('チェックボタンをクリックするとonToggle(id)が呼ばれる', async () => {
    const user = userEvent.setup()
    const onToggle = vi.fn()
    const todo = makeTodo()
    render(<TodoItem todo={todo} onToggle={onToggle} onDelete={vi.fn()} onEdit={vi.fn()} />)
    // チェックボタンはtitleなし・最初のbuttonとして取得
    const buttons = screen.getAllByRole('button')
    await user.click(buttons[0])
    expect(onToggle).toHaveBeenCalledOnce()
    expect(onToggle).toHaveBeenCalledWith('todo-1')
  })

  it('削除ボタン(title="削除")クリックでonDelete(id)が呼ばれる', async () => {
    const user = userEvent.setup()
    const onDelete = vi.fn()
    const todo = makeTodo()
    render(<TodoItem todo={todo} onToggle={vi.fn()} onDelete={onDelete} onEdit={vi.fn()} />)
    await user.click(screen.getByTitle('削除'))
    expect(onDelete).toHaveBeenCalledOnce()
    expect(onDelete).toHaveBeenCalledWith('todo-1')
  })

  it('編集ボタン(title="編集")クリックで編集用inputが表示される', async () => {
    const user = userEvent.setup()
    const todo = makeTodo()
    render(<TodoItem todo={todo} onToggle={vi.fn()} onDelete={vi.fn()} onEdit={vi.fn()} />)
    await user.click(screen.getByTitle('編集'))
    expect(screen.getByDisplayValue('テストタスク')).toBeInTheDocument()
  })

  it('編集モードでEnterキーを押すとonEdit(id, newText)が呼ばれる', async () => {
    const user = userEvent.setup()
    const onEdit = vi.fn()
    const todo = makeTodo()
    render(<TodoItem todo={todo} onToggle={vi.fn()} onDelete={vi.fn()} onEdit={onEdit} />)
    await user.click(screen.getByTitle('編集'))
    const input = screen.getByDisplayValue('テストタスク')
    await user.clear(input)
    await user.type(input, '更新テキスト')
    await user.keyboard('{Enter}')
    expect(onEdit).toHaveBeenCalledWith('todo-1', '更新テキスト')
  })

  it('編集モードでEscapeキーを押すとonEditは呼ばれず元のテキストに戻る', async () => {
    const user = userEvent.setup()
    const onEdit = vi.fn()
    const todo = makeTodo()
    render(<TodoItem todo={todo} onToggle={vi.fn()} onDelete={vi.fn()} onEdit={onEdit} />)
    await user.click(screen.getByTitle('編集'))
    const input = screen.getByDisplayValue('テストタスク')
    await user.clear(input)
    await user.type(input, '変更中テキスト')
    await user.keyboard('{Escape}')
    expect(onEdit).not.toHaveBeenCalled()
    expect(screen.getByText('テストタスク')).toBeInTheDocument()
  })

  it('編集モードで保存ボタン(title="保存")クリックでonEdit(id, newText)が呼ばれる', async () => {
    const user = userEvent.setup()
    const onEdit = vi.fn()
    const todo = makeTodo()
    render(<TodoItem todo={todo} onToggle={vi.fn()} onDelete={vi.fn()} onEdit={onEdit} />)
    await user.click(screen.getByTitle('編集'))
    const input = screen.getByDisplayValue('テストタスク')
    await user.clear(input)
    await user.type(input, '更新テキスト')
    // 保存ボタンクリック時にinputのblurが先行しhandleEditSaveが呼ばれる
    await user.click(screen.getByTitle('保存'))
    expect(onEdit).toHaveBeenCalledWith('todo-1', '更新テキスト')
  })

  it('編集モードでキャンセルボタン(title="キャンセル")クリックでonEditは呼ばれず元に戻る', () => {
    const onEdit = vi.fn()
    const todo = makeTodo()
    render(<TodoItem todo={todo} onToggle={vi.fn()} onDelete={vi.fn()} onEdit={onEdit} />)
    // fireEventを使ってblurによる意図しないhandleEditSave発火を避ける
    fireEvent.click(screen.getByTitle('編集'))
    const input = screen.getByDisplayValue('テストタスク')
    fireEvent.change(input, { target: { value: '変更中テキスト' } })
    fireEvent.click(screen.getByTitle('キャンセル'))
    expect(onEdit).not.toHaveBeenCalled()
    expect(screen.getByText('テストタスク')).toBeInTheDocument()
  })

  it('編集モードで空テキスト+EnterでonEditは呼ばれず元のテキストに戻る', async () => {
    const user = userEvent.setup()
    const onEdit = vi.fn()
    const todo = makeTodo()
    render(<TodoItem todo={todo} onToggle={vi.fn()} onDelete={vi.fn()} onEdit={onEdit} />)
    await user.click(screen.getByTitle('編集'))
    const input = screen.getByDisplayValue('テストタスク')
    await user.clear(input)
    await user.keyboard('{Enter}')
    expect(onEdit).not.toHaveBeenCalled()
    expect(screen.getByText('テストタスク')).toBeInTheDocument()
  })
})
