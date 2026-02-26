import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { FilterBar } from './FilterBar'
import type { FilterStatus } from '../types'

const defaultProps = {
  filter: 'all' as FilterStatus,
  onFilterChange: vi.fn(),
  activeCount: 3,
  completedCount: 2,
  totalCount: 5,
  onClearCompleted: vi.fn(),
}

describe('FilterBar', () => {
  it('「すべて」「未完了」「完了」の3ボタンが表示される', () => {
    render(<FilterBar {...defaultProps} />)
    expect(screen.getByRole('button', { name: 'すべて' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '未完了' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '完了' })).toBeInTheDocument()
  })

  it('「すべて」ボタンクリックでonFilterChangeが"all"で呼ばれる', async () => {
    const user = userEvent.setup()
    const onFilterChange = vi.fn()
    render(<FilterBar {...defaultProps} onFilterChange={onFilterChange} />)
    await user.click(screen.getByRole('button', { name: 'すべて' }))
    expect(onFilterChange).toHaveBeenCalledWith('all')
  })

  it('「未完了」ボタンクリックでonFilterChangeが"active"で呼ばれる', async () => {
    const user = userEvent.setup()
    const onFilterChange = vi.fn()
    render(<FilterBar {...defaultProps} onFilterChange={onFilterChange} />)
    await user.click(screen.getByRole('button', { name: '未完了' }))
    expect(onFilterChange).toHaveBeenCalledWith('active')
  })

  it('「完了」ボタンクリックでonFilterChangeが"completed"で呼ばれる', async () => {
    const user = userEvent.setup()
    const onFilterChange = vi.fn()
    render(<FilterBar {...defaultProps} onFilterChange={onFilterChange} />)
    await user.click(screen.getByRole('button', { name: '完了' }))
    expect(onFilterChange).toHaveBeenCalledWith('completed')
  })

  it('activeCountの件数が表示される', () => {
    render(<FilterBar {...defaultProps} activeCount={7} completedCount={0} totalCount={7} />)
    expect(screen.getByText('7')).toBeInTheDocument()
  })

  it('totalCountが「計 X 件」形式で表示される', () => {
    render(<FilterBar {...defaultProps} totalCount={10} />)
    expect(screen.getByText(/計 10 件/)).toBeInTheDocument()
  })

  it('completedCount=0のとき完了件数・「完了を削除」ボタンは非表示', () => {
    render(<FilterBar {...defaultProps} completedCount={0} totalCount={3} activeCount={3} />)
    expect(screen.queryByText(/件完了/)).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: '完了を削除' })).not.toBeInTheDocument()
  })

  it('completedCount>=1のとき完了件数・「完了を削除」ボタンが表示される', () => {
    render(<FilterBar {...defaultProps} completedCount={2} />)
    // 完了件数の数字が表示される
    expect(screen.getByText('2')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '完了を削除' })).toBeInTheDocument()
  })

  it('「完了を削除」クリックでonClearCompletedが呼ばれる', async () => {
    const user = userEvent.setup()
    const onClearCompleted = vi.fn()
    render(<FilterBar {...defaultProps} completedCount={2} onClearCompleted={onClearCompleted} />)
    await user.click(screen.getByRole('button', { name: '完了を削除' }))
    expect(onClearCompleted).toHaveBeenCalledOnce()
  })
})
