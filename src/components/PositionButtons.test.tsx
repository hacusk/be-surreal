import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { PositionButtons } from './PositionButtons'

describe('PositionButtons', () => {
  it('renders 4 position buttons', () => {
    render(<PositionButtons value="tl" onChange={() => {}} />)
    expect(screen.getAllByRole('button')).toHaveLength(4)
  })

  it('marks the selected button as aria-pressed', () => {
    render(<PositionButtons value="br" onChange={() => {}} />)
    expect(screen.getByText('右下')).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByText('左上')).toHaveAttribute('aria-pressed', 'false')
    expect(screen.getByText('右上')).toHaveAttribute('aria-pressed', 'false')
    expect(screen.getByText('左下')).toHaveAttribute('aria-pressed', 'false')
  })

  it('calls onChange with the clicked position', async () => {
    const onChange = vi.fn()
    const user = userEvent.setup()
    render(<PositionButtons value="tl" onChange={onChange} />)
    await user.click(screen.getByText('右上'))
    expect(onChange).toHaveBeenCalledWith('tr')
  })

  it('calls onChange once per click', async () => {
    const onChange = vi.fn()
    const user = userEvent.setup()
    render(<PositionButtons value="tl" onChange={onChange} />)
    await user.click(screen.getByText('左下'))
    expect(onChange).toHaveBeenCalledTimes(1)
  })
})
