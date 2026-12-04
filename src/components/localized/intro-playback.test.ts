import { afterEach, expect, it, vi } from "vitest"

import { createIntroPlayback } from "./intro-playback"

afterEach(() => vi.useRealTimers())

it("advances automatically every 1.5 seconds and loops through all introductions", () => {
  vi.useFakeTimers()
  const changes: number[] = []
  const playback = createIntroPlayback({
    count: 3,
    onChange: (i) => changes.push(i),
  })
  playback.play()
  vi.advanceTimersByTime(1499)
  expect(changes).toEqual([])
  vi.advanceTimersByTime(1)
  expect(changes).toEqual([1])
  vi.advanceTimersByTime(3000)
  expect(changes).toEqual([1, 2, 0])
  playback.dispose()
})

it("pauses without skipping content and resumes from the current introduction", () => {
  vi.useFakeTimers()
  const changes: number[] = []
  const playback = createIntroPlayback({
    count: 3,
    onChange: (i) => changes.push(i),
  })
  playback.play()
  vi.advanceTimersByTime(1500)
  playback.pause()
  vi.advanceTimersByTime(20000)
  expect(changes).toEqual([1])
  playback.play()
  vi.advanceTimersByTime(1500)
  expect(changes).toEqual([1, 2])
  playback.dispose()
})

it("does not create duplicate clocks when visibility resumes more than once", () => {
  vi.useFakeTimers()
  const changes: number[] = []
  const playback = createIntroPlayback({
    count: 3,
    onChange: (i) => changes.push(i),
  })
  playback.play()
  playback.play()
  vi.advanceTimersByTime(1500)
  expect(changes).toEqual([1])
  playback.dispose()
  vi.advanceTimersByTime(3000)
  expect(changes).toEqual([1])
})

it.each([0, 1])("does not schedule a loop for %s introductions", (count) => {
  vi.useFakeTimers()
  const playback = createIntroPlayback({
    count,
    onChange: () => {
      throw new Error("Should not advance")
    },
  })
  playback.play()
  expect(vi.getTimerCount()).toBe(0)
  playback.dispose()
})
