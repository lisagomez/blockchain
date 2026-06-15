'use client'

import type { CSSProperties } from 'react'
import { kpiSlide, type Kpi } from '../data/slides'
import { useCountUp } from '../hooks/use-count-up'

/* Stat slide: tres KPIs metálicos con numerales en mono que cuentan hacia arriba,
 * subrayado de acento que se dibuja, y reveal fade + rise. */

const S: Record<string, CSSProperties> = {
  kick: {
    position: 'absolute',
    left: '50%',
    top: 108,
    transform: 'translateX(-50%)',
    fontFamily: 'var(--font-mono)',
    fontSize: 17,
    letterSpacing: 'var(--track-kicker)',
    textTransform: 'uppercase',
    color: 'var(--text-steel)',
    whiteSpace: 'nowrap',
  },
  grid: {
    position: 'absolute',
    left: '50%',
    top: '50%',
    transform: 'translate(-50%, -44%)',
    display: 'flex',
    gap: 60,
  },
  kpi: { width: 320, textAlign: 'center' },
  v: {
    fontFamily: 'var(--font-mono)',
    fontWeight: 600,
    fontSize: 96,
    lineHeight: 1,
    letterSpacing: '-0.03em',
    backgroundImage: 'var(--metal)',
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    color: 'transparent',
    WebkitTextFillColor: 'transparent',
    filter: 'drop-shadow(0 12px 30px rgba(0,0,0,.5))',
    whiteSpace: 'nowrap',
  },
  u: {
    height: 3,
    width: '64%',
    margin: '18px auto 0',
    borderRadius: 2,
    background: 'linear-gradient(90deg, var(--accent), var(--accent-hi))',
    boxShadow: 'var(--glow-accent-strong)',
    transformOrigin: 'center',
    transition: 'transform var(--dur-scene) var(--ease-out)',
  },
  l: {
    marginTop: 24,
    fontFamily: 'var(--font-display)',
    fontWeight: 600,
    fontSize: 25,
    color: 'var(--text-hi)',
  },
  n: { marginTop: 8, fontSize: 16, color: 'var(--text-steel)' },
}

function KpiValue({ kpi, active }: { kpi: Kpi; active: boolean }) {
  const counted = useCountUp(kpi.number ?? 0, active && kpi.number !== undefined)
  if (kpi.number === undefined) return <>{kpi.static}</>
  return (
    <>
      {kpi.prefix ?? ''}
      {Math.round(counted)}
      {kpi.suffix ?? ''}
    </>
  )
}

export function KpiSlide({ active }: { active: boolean }) {
  return (
    <>
      <div style={S.kick}>{kpiSlide.kicker}</div>
      <div style={S.grid}>
        {kpiSlide.kpis.map((kpi, i) => (
          <div
            key={kpi.label}
            style={{
              ...S.kpi,
              opacity: active ? 1 : 0,
              transform: active ? 'translateY(0)' : 'translateY(22px)',
              transition: `opacity var(--dur-reveal) var(--ease-out) ${i * 140}ms, transform var(--dur-reveal) var(--ease-out) ${i * 140}ms`,
            }}
          >
            <div style={S.v}>
              <KpiValue kpi={kpi} active={active} />
            </div>
            <div style={{ ...S.u, transform: active ? 'scaleX(1)' : 'scaleX(0)' }} />
            <div style={S.l}>{kpi.label}</div>
            <div style={S.n}>{kpi.note}</div>
          </div>
        ))}
      </div>
    </>
  )
}
