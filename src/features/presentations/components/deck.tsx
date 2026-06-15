'use client'

import { useCallback, useEffect, useState } from 'react'
import { SlideFrame } from './slide-frame'
import { TitleSlide } from './title-slide'
import { KpiSlide } from './kpi-slide'

const STAGE_W = 1280
const STAGE_H = 720
const SLIDE_COUNT = 2

export function Deck() {
  const [index, setIndex] = useState(0)
  const [scale, setScale] = useState(1)

  const go = useCallback((dir: number) => {
    setIndex((i) => Math.min(Math.max(i + dir, 0), SLIDE_COUNT - 1))
  }, [])

  // Escalar el stage 16:9 para encajar (contain) en el viewport.
  useEffect(() => {
    const fit = () =>
      setScale(Math.min(window.innerWidth / STAGE_W, window.innerHeight / STAGE_H))
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])

  // Navegación por teclado.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') go(1)
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') go(-1)
      else if (e.key === 'Home') setIndex(0)
      else if (e.key === 'End') setIndex(SLIDE_COUNT - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go])

  const progress = (index + 1) / SLIDE_COUNT

  return (
    <div
      onClick={() => go(1)}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'var(--bg-black, #000)',
        display: 'grid',
        placeItems: 'center',
        cursor: 'pointer',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          width: STAGE_W,
          height: STAGE_H,
          transform: `scale(${scale})`,
          transformOrigin: 'center',
          position: 'relative',
        }}
      >
        {/* Crossfade entre slides — ambos montados, opacidad conmutada. */}
        {[0, 1].map((i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              inset: 0,
              opacity: index === i ? 1 : 0,
              pointerEvents: index === i ? 'auto' : 'none',
              transition: 'opacity var(--dur-scene) var(--ease-out)',
            }}
          >
            <SlideFrame progress={progress}>
              {i === 0 ? <TitleSlide /> : <KpiSlide active={index === 1} />}
            </SlideFrame>
          </div>
        ))}
      </div>

      {/* Dots de navegación (presentation furniture). */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: 'fixed',
          bottom: 22,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: 10,
        }}
      >
        {Array.from({ length: SLIDE_COUNT }).map((_, i) => (
          <button
            key={i}
            aria-label={`Ir a slide ${i + 1}`}
            onClick={() => setIndex(i)}
            style={{
              width: index === i ? 26 : 9,
              height: 9,
              padding: 0,
              border: 'none',
              borderRadius: 'var(--r-pill)',
              cursor: 'pointer',
              background:
                index === i ? 'var(--accent)' : 'var(--text-dim)',
              boxShadow: index === i ? 'var(--glow-accent)' : 'none',
              transition: 'width var(--dur-reveal) var(--ease-out)',
            }}
          />
        ))}
      </div>
    </div>
  )
}
