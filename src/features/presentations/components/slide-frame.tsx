import type { CSSProperties, ReactNode } from 'react'
import { deckMeta } from '../data/slides'

/* Marco atmosférico Titaniumorphism: fondo grafito radial + hatch cepillado +
 * viñeta + chrome (diamante metálico + wordmark, meta line) + progress hairline.
 * El stage es 1280×720; el Deck lo escala para encajar en el viewport. */

const STYLES: Record<string, CSSProperties> = {
  slide: {
    position: 'relative',
    width: 1280,
    height: 720,
    background: 'var(--surface-page)',
    overflow: 'hidden',
    fontFamily: 'var(--font-body)',
  },
  brushed: { position: 'absolute', inset: 0, opacity: 0.05, background: 'var(--brushed)' },
  vig: { position: 'absolute', inset: 0, background: 'var(--vignette)', pointerEvents: 'none' },
  chromeL: {
    position: 'absolute',
    left: 42,
    top: 36,
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    opacity: 0.6,
  },
  dia: {
    width: 11,
    height: 11,
    transform: 'rotate(45deg)',
    background: 'var(--metal)',
    borderRadius: 2,
  },
  wm: {
    fontFamily: 'var(--font-mono)',
    fontSize: 12,
    letterSpacing: '0.34em',
    color: 'var(--text-steel)',
    textTransform: 'uppercase',
  },
  chromeR: {
    position: 'absolute',
    right: 42,
    top: 38,
    fontFamily: 'var(--font-mono)',
    fontSize: 11,
    letterSpacing: '0.22em',
    color: 'var(--text-dim)',
    textTransform: 'uppercase',
  },
  bar: {
    position: 'absolute',
    left: 0,
    bottom: 0,
    height: 2,
    background: 'linear-gradient(90deg, var(--accent), var(--accent-hi))',
    boxShadow: 'var(--glow-accent)',
    transition: 'width var(--dur-scene) var(--ease-out)',
  },
}

export function SlideFrame({
  children,
  progress,
}: {
  children: ReactNode
  /** 0–1: ancho de la hairline de progreso inferior. */
  progress: number
}) {
  return (
    <div style={STYLES.slide}>
      <div style={STYLES.brushed} />
      {children}
      <div style={STYLES.chromeL}>
        <div style={STYLES.dia} />
        <div style={STYLES.wm}>{deckMeta.watermark}</div>
      </div>
      <div style={STYLES.chromeR}>{deckMeta.metaLine}</div>
      <div style={STYLES.vig} />
      <div style={{ ...STYLES.bar, width: `${Math.max(6, progress * 100)}%` }} />
    </div>
  )
}
