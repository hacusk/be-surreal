import { describe, it, expect, vi, afterEach } from 'vitest'
import { currentTimeStr } from './time'

describe('currentTimeStr', () => {
  afterEach(() => vi.useRealTimers())

  it('returns time in HH:MM format', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2024-01-15T14:30:00'))
    expect(currentTimeStr()).toBe('14:30')
  })

  it('pads single-digit hours and minutes with leading zeros', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2024-01-15T03:07:00'))
    expect(currentTimeStr()).toBe('03:07')
  })

  it('handles midnight correctly', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2024-01-15T00:00:00'))
    expect(currentTimeStr()).toBe('00:00')
  })
})
