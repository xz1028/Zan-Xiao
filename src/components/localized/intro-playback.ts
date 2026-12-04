export function createIntroPlayback({
  count,
  initialIndex = 0,
  onChange,
}: {
  count: number
  initialIndex?: number
  onChange: (index: number) => void
}) {
  let index = initialIndex
  let timer: ReturnType<typeof setInterval> | undefined
  const pause = () => {
    clearInterval(timer)
    timer = undefined
  }
  return {
    play() {
      if (timer !== undefined || count < 2) return
      timer = setInterval(() => {
        index = (index + 1) % count
        onChange(index)
      }, 5000)
    },
    pause,
    dispose: pause,
  }
}
