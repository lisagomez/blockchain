'use client'

import type { BillingCycle } from '@/shared/types/database'

type Props = {
  value: BillingCycle
  onChange: (cycle: BillingCycle) => void
}

export function BillingCycleToggle({ value, onChange }: Props) {
  return (
    <div className="inline-flex rounded-full border border-border bg-bg-elevated p-1">
      <button
        type="button"
        onClick={() => onChange('monthly')}
        className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
          value === 'monthly'
            ? 'bg-bg-card text-text shadow-sm'
            : 'text-text-muted hover:text-text'
        }`}
      >
        Mensual
      </button>
      <button
        type="button"
        onClick={() => onChange('annual')}
        className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
          value === 'annual'
            ? 'bg-bg-card text-text shadow-sm'
            : 'text-text-muted hover:text-text'
        }`}
      >
        Anual
        <span className="ml-2 rounded-full bg-crypto-500/20 px-2 py-0.5 text-xs text-crypto-500">
          -17%
        </span>
      </button>
    </div>
  )
}
