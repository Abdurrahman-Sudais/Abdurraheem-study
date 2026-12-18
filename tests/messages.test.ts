import { describe, expect, it } from 'vitest'
import { daysUntil, formatClock, formatDuration, greeting, resultMessage } from '@/lib/messages'

describe('greeting', () => {
  it.each([
    [7, 'Good morning, Abdurraheem\u00a0⭐'],
    [13, 'Good afternoon, Abdurraheem\u00a0⭐'],
    [19, 'Good evening, Abdurraheem\u00a0⭐'],
    [23, 'Studying late, Abdurraheem?\u00a0🌙'],
    [3, 'Studying late, Abdurraheem?\u00a0🌙'],
  ])('at %i:00 says "%s"', (h, title) => expect(greeting(h, 'Abdurraheem').title).toBe(title))
})

describe('resultMessage', () => {
  it.each([
    [90, 'Brilliant, Abdurraheem!'],
    [78, 'Well done, Abdurraheem!'],
    [70, 'Well done, Abdurraheem!'],
    [55, 'Good effort, Abdurraheem'],
    [35, 'Keep pushing, Abdurraheem'],
    [10, 'Every expert started here, Abdurraheem'],
  ])('%i%% → %s', (p, title) => expect(resultMessage(p, 'Abdurraheem').title).toBe(title))
})

describe('formatting', () => {
  it('counts days to the exam', () => {
    expect(daysUntil('2027-04-15', '2026-12-08')).toBe(128)
    expect(daysUntil('2026-12-08', '2026-12-08')).toBe(0)
  })
  it('formats the timer and durations', () => {
    expect(formatClock(28 * 60 + 45)).toBe('28:45')
    expect(formatClock(2 * 3600 + 5)).toBe('2:00:05')
    expect(formatClock(-3)).toBe('00:00')
    expect(formatDuration(24 * 60 + 18)).toBe('24m 18s')
  })
})
