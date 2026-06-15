'use client'

import { useState } from 'react'
import { HARDCODED_PLANS } from '@/features/checkout/data/plans'
import { PricingCard } from '@/features/checkout/components/PricingCard'
import { BillingCycleToggle } from '@/features/checkout/components/BillingCycleToggle'
import type { BillingCycle } from '@/shared/types/database'

export default function PricingPage() {
  const [cycle, setCycle] = useState<BillingCycle>('monthly')

  return (
    <main className="min-h-screen px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <header className="text-center">
          <h1 className="text-5xl font-bold text-text">
            Stack web3 listo para producción
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-text-muted">
            Paga con USDC on-chain o Polar (tarjeta / PayPal). Activación
            automática en menos de 60 segundos.
          </p>

          <div className="mt-10 flex justify-center">
            <BillingCycleToggle value={cycle} onChange={setCycle} />
          </div>
        </header>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {HARDCODED_PLANS.map((plan) => (
            <PricingCard
              key={plan.slug}
              plan={plan}
              cycle={cycle}
              highlighted={plan.slug === 'pro'}
            />
          ))}
        </div>

        <div className="mt-16 grid gap-6 rounded-2xl border border-border bg-bg-card p-8 sm:grid-cols-2">
          <div className="flex items-start gap-4">
            <span className="text-3xl">⛓️</span>
            <div>
              <h3 className="font-semibold text-text">USDC on-chain (Base)</h3>
              <p className="mt-1 text-sm text-text-muted">
                Pago directo a wallet del negocio. Sin custodios, sin
                intermediarios. Gas en centavos.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <span className="text-3xl">💳</span>
            <div>
              <h3 className="font-semibold text-text">Polar (tarjeta / PayPal)</h3>
              <p className="mt-1 text-sm text-text-muted">
                Merchant of Record. Maneja IVA y compliance fiscal por ti.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
