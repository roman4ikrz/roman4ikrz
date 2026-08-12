import { useEffect, useState } from 'react'

export function useIsMobile(breakpoint = 768) {
  const [mobile, setMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < breakpoint || 'ontouchstart' in window : false,
  )

  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${breakpoint - 1}px)`)
    const touch = window.matchMedia('(hover: none)')
    const update = () => setMobile(mq.matches || touch.matches)
    update()
    mq.addEventListener('change', update)
    touch.addEventListener('change', update)
    return () => {
      mq.removeEventListener('change', update)
      touch.removeEventListener('change', update)
    }
  }, [breakpoint])

  return mobile
}
