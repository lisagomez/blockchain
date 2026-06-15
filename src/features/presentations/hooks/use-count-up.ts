'use client'

import { useEffect, useRef, useState } from 'react'

/** Cuenta de 0 → target con ease-out cuando `active` es true. Cinematográfico, sobrio. */
export function useCountUp(target: number, active: boolean, durationMs = 1100) {
  const [value, setValue] = useState(0)
  const frame = useRef<number>(0)

  useEffect(() => {
    if (!active) {
      setValue(0)
      return
    }
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min((now - start) / durationMs, 1)
      // ease-out cubic — mismo espíritu que --ease-out del design system
      const eased = 1 - Math.pow(1 - t, 3)
      setValue(target * eased)
      if (t < 1) frame.current = requestAnimationFrame(tick)
    }
    frame.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame.current)
  }, [target, active, durationMs])

  return value
}
