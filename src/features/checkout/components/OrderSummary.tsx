import type { BillingCycle } from '@/shared/types/database'

type PlanData = {
  name: string
  price_usd_monthly: number
  price_usd_annual: number
  features: string[]
}

type Props = {
  plan: PlanData
  cycle: BillingCycle
}

export function OrderSummary({ plan, cycle }: Props) {
  const price = cycle === 'monthly' ? plan.price_usd_monthly : plan.price_usd_annual
  const cycleLabel = cycle === 'monthly' ? 'Mensual' : 'Anual'

  return (
    <aside className="rounded-2xl border border-border bg-bg-card p-6">
      <h2 className="text-sm font-medium uppercase tracking-wide text-text-muted">
        Resumen
      </h2>

      <div className="mt-4 flex items-baseline justify-between">
        <span className="text-xl font-semibold text-text">{plan.name}</span>
        <span className="text-text-muted">{cycleLabel}</span>
      </div>

      <ul className="mt-6 space-y-2">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2 text-sm text-text-muted">
            <span className="mt-0.5 text-crypto-500">✓</span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <div className="my-6 border-t border-border" />

      <div className="flex items-baseline justify-between">
        <span className="text-text-muted">Total</span>
        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-bold text-text">${price}</span>
          <span className="text-sm text-text-muted">USD</span>
        </div>
      </div>

      <p className="mt-3 text-xs text-text-dim">
        Activación instantánea. Sin compromiso. Cancela cuando quieras.
      </p>
    </aside>
  )
}
