import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TodoInput } from './TodoInput'

describe('TodoInput', () => {
  it('入力フィールド・優先度セレクト・追加ボタンがレンダリングされる', () => {
    render(<TodoInput onAdd={vi.fn()} />)
    expect(screen.getByPlaceholderText('新しいタスクを入力...')).toBeInTheDocument()
    expect(screen.getByRole('combobox')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /追加/ })).toBeInTheDocument()
  })

  it('入力が空のとき追加ボタンはdisabled', () => {
    render(<TodoInput onAdd={vi.fn()} />)
    expect(screen.getByRole('button', { name: /追加/ })).toBeDisabled()
  })

  it('テキスト入力後は追加ボタンが有効になる', async () => {
    const user = userEvent.setup()
    render(<TodoInput onAdd={vi.fn()} />)
    await user.type(screen.getByPlaceholderText('新しいタスクを入力...'), 'テストタスク')
    expect(screen.getByRole('button', { name: /追加/ })).toBeEnabled()
  })

  it('Submit時にonAddが(text, priority)で呼ばれる', async () => {
    const user = userEvent.setup()
    const onAdd = vi.fn()
    render(<TodoInput onAdd={onAdd} />)
    await user.type(screen.getByPlaceholderText('新しいタスクを入力...'), 'テストタスク')
    await user.click(screen.getByRole('button', { name: /追加/ }))
    expect(onAdd).toHaveBeenCalledOnce()
    expect(onAdd).toHaveBeenCalledWith('テストタスク', 'medium')
  })

  it('Submit後に入力フィールドがリセットされる', async () => {
    const user = userEvent.setup()
    render(<TodoInput onAdd={vi.fn()} />)
    const input = screen.getByPlaceholderText('新しいタスクを入力...')
    await user.type(input, 'テストタスク')
    await user.click(screen.getByRole('button', { name: /追加/ }))
    expect(input).toHaveValue('')
  })

  it('スペースのみの入力ではonAddが呼ばれない', async () => {
    const user = userEvent.setup()
    const onAdd = vi.fn()
    render(<TodoInput onAdd={onAdd} />)
    // スペースのみ入力するとボタンはdisabledのままなのでクリックしても何も起きない
    await user.type(screen.getByPlaceholderText('新しいタスクを入力...'), '   ')
    await user.click(screen.getByRole('button', { name: /追加/ }))
    expect(onAdd).not.toHaveBeenCalled()
  })

  it('デフォルト優先度は medium', () => {
    render(<TodoInput onAdd={vi.fn()} />)
    expect(screen.getByRole('combobox')).toHaveValue('medium')
  })

  it('優先度をhighに変更してSubmitすると高優先度で呼ばれる', async () => {
    const user = userEvent.setup()
    const onAdd = vi.fn()
    render(<TodoInput onAdd={onAdd} />)
    await user.type(screen.getByPlaceholderText('新しいタスクを入力...'), 'テストタスク')
    await user.selectOptions(screen.getByRole('combobox'), 'high')
    await user.click(screen.getByRole('button', { name: /追加/ }))
    expect(onAdd).toHaveBeenCalledWith('テストタスク', 'high')
  })

  it('優先度をlowに変更してSubmitすると低優先度で呼ばれる', async () => {
    const user = userEvent.setup()
    const onAdd = vi.fn()
    render(<TodoInput onAdd={onAdd} />)
    await user.type(screen.getByPlaceholderText('新しいタスクを入力...'), 'テストタスク')
    await user.selectOptions(screen.getByRole('combobox'), 'low')
    await user.click(screen.getByRole('button', { name: /追加/ }))
    expect(onAdd).toHaveBeenCalledWith('テストタスク', 'low')
  })
})
