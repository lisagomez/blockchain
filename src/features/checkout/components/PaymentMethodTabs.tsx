'use client'

import type { PaymentMethod } from '@/shared/types/database'

type Props = {
  value: PaymentMethod
  onChange: (method: PaymentMethod) => void
}

export function PaymentMethodTabs({ value, onChange }: Props) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <button
        type="button"
        onClick={() => onChange('usdc')}
        className={`flex flex-col items-start rounded-xl border p-5 text-left transition-all ${
          value === 'usdc'
            ? 'border-crypto-500 bg-crypto-500/5'
            : 'border-border bg-bg-elevated hover:border-border-hover'
        }`}
      >
        <span className="text-2xl">⛓️</span>
        <span className="mt-3 font-semibold text-text">USDC</span>
        <span className="mt-1 text-xs text-text-muted">On-chain · Base · sin custodios</span>
      </button>

      <button
        type="button"
        onClick={() => onChange('polar')}
        className={`flex flex-col items-start rounded-xl border p-5 text-left transition-all ${
          value === 'polar'
            ? 'border-polar-500 bg-polar-500/5'
            : 'border-border bg-bg-elevated hover:border-border-hover'
        }`}
      >
        <span className="text-2xl">💳</span>
        <span className="mt-3 font-semibold text-text">Polar</span>
        <span className="mt-1 text-xs text-text-muted">Tarjeta · PayPal · Apple Pay</span>
      </button>
    </div>
  )
}
