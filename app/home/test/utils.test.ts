import { describe, it, expect } from 'vitest'
import { convertTo12HourFormat } from '../Scheduling/utils'

describe('convertTo12HourFormat', () => {
  it('converts 24-hour time to 12-hour AM format', () => {
    expect(convertTo12HourFormat('09:00')).toBe('9:00 AM')
    expect(convertTo12HourFormat('00:30')).toBe('12:30 AM')
    expect(convertTo12HourFormat('11:45')).toBe('11:45 AM')
  })

  it('converts 24-hour time to 12-hour PM format', () => {
    expect(convertTo12HourFormat('13:00')).toBe('1:00 PM')
    expect(convertTo12HourFormat('12:00')).toBe('12:00 PM')
    expect(convertTo12HourFormat('23:59')).toBe('11:59 PM')
  })

  it('handles edge cases', () => {
    expect(convertTo12HourFormat('12:00')).toBe('12:00 PM')
    expect(convertTo12HourFormat('00:00')).toBe('12:00 AM')
    expect(convertTo12HourFormat('24:00')).toBe('12:00 PM')
  })

  it('returns original string if no colon found', () => {
    expect(convertTo12HourFormat('invalid')).toBe('invalid')
    expect(convertTo12HourFormat('')).toBe('')
  })

  it('handles single digit hours and minutes', () => {
    expect(convertTo12HourFormat('09:05')).toBe('9:05 AM')
    expect(convertTo12HourFormat('14:05')).toBe('2:05 PM')
  })
})
