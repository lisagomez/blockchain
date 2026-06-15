import type { CSSProperties } from 'react'
import { titleSlide } from '../data/slides'

/* Title slide: ambient graph + wordmark metálico + kicker mono + tagline de tres pesos. */

const S: Record<string, CSSProperties> = {
  dots: { position: 'absolute', inset: 0, opacity: 0.13 },
  center: {
    position: 'absolute',
    left: '50%',
    top: '50%',
    transform: 'translate(-50%, -50%)',
    textAlign: 'center',
    width: 1120,
  },
  mega: {
    fontFamily: 'var(--font-display)',
    fontWeight: 800,
    fontSize: 104,
    lineHeight: 0.95,
    letterSpacing: 'var(--track-mega)',
    backgroundImage: 'var(--metal)',
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    color: 'transparent',
    WebkitTextFillColor: 'transparent',
    filter: 'drop-shadow(0 14px 40px rgba(0,0,0,.5))',
  },
  sub: {
    marginTop: 14,
    fontFamily: 'var(--font-mono)',
    fontSize: 18,
    letterSpacing: '0.34em',
    textTransform: 'uppercase',
    color: 'var(--text-steel)',
  },
  rule: {
    width: 240,
    height: 1,
    margin: '30px auto',
    background: 'linear-gradient(90deg, transparent, var(--text-steel), transparent)',
  },
  tag: {
    width: 840,
    margin: '0 auto',
    fontFamily: 'var(--font-display)',
    fontWeight: 500,
    fontSize: 32,
    lineHeight: 1.3,
    color: 'var(--text-hi)',
  },
  acc: { color: 'var(--accent)' },
  dim: { color: 'var(--text-dim)' },
  metal: {
    backgroundImage: 'var(--metal)',
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    color: 'transparent',
    WebkitTextFillColor: 'transparent',
  },
}

export function TitleSlide() {
  const { wordmark, kicker, tagline } = titleSlide
  return (
    <>
      <svg style={S.dots} width="1280" height="720">
        <g stroke="var(--text-steel)">
          <line x1="180" y1="150" x2="360" y2="110" />
          <line x1="360" y1="110" x2="520" y2="220" />
          <line x1="1080" y1="160" x2="940" y2="250" />
          <line x1="940" y1="250" x2="1120" y2="360" />
          <line x1="220" y1="560" x2="420" y2="600" />
          <line x1="1040" y1="580" x2="880" y2="500" />
        </g>
        <g fill="#cdd7df">
          {[
            [180, 150],
            [360, 110],
            [520, 220],
            [1080, 160],
            [940, 250],
            [1120, 360],
            [220, 560],
            [420, 600],
            [1040, 580],
            [880, 500],
          ].map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={3} />
          ))}
        </g>
      </svg>
      <div style={S.center}>
        <div style={S.mega}>{wordmark}</div>
        <div style={S.sub}>{kicker}</div>
        <div style={S.rule} />
        <div style={S.tag}>
          {tagline.lead}
          <span style={S.acc}>{tagline.accent}</span>
          {tagline.mid}
          <span style={S.metal}>{tagline.metal}</span>
          <span style={S.dim}>{tagline.dim}</span>
        </div>
      </div>
    </>
  )
}
