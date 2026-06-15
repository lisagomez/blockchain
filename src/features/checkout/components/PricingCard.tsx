import Link from 'next/link'
import type { BillingCycle } from '@/shared/types/database'

type PlanData = {
  slug: string
  name: string
  price_usd_monthly: number
  price_usd_annual: number
  features: string[]
}

type Props = {
  plan: PlanData
  cycle: BillingCycle
  highlighted?: boolean
}

export function PricingCard({ plan, cycle, highlighted = false }: Props) {
  const price = cycle === 'monthly' ? plan.price_usd_monthly : plan.price_usd_annual
  const cycleLabel = cycle === 'monthly' ? '/ mes' : '/ año'
  const annualSavings =
    cycle === 'annual' ? plan.price_usd_monthly * 12 - plan.price_usd_annual : 0

  return (
    <div
      className={`relative flex flex-col rounded-2xl border p-8 transition-all ${
        highlighted
          ? 'border-crypto-500 bg-bg-card shadow-[0_0_40px_-10px_rgba(0,229,160,0.4)]'
          : 'border-border bg-bg-card hover:border-border-hover'
      }`}
    >
      {highlighted && (
        <span className="absolute -top-3 left-8 rounded-full bg-crypto-500 px-3 py-1 text-xs font-semibold text-bg">
          Más popular
        </span>
      )}

      <h3 className="text-2xl font-bold text-text">{plan.name}</h3>

      <div className="mt-4 flex items-baseline gap-2">
        <span className="text-5xl font-bold text-text">${price}</span>
        <span className="text-text-muted">USD {cycleLabel}</span>
      </div>

      {annualSavings > 0 && (
        <p className="mt-1 text-sm text-crypto-500">
          Ahorras ${annualSavings} al año
        </p>
      )}

      <ul className="mt-8 flex-1 space-y-3">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-text-muted">
            <span className="mt-1 text-crypto-500">✓</span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <Link
        href={`/checkout/${plan.slug}?cycle=${cycle}`}
        className={`mt-8 inline-flex items-center justify-center rounded-xl px-6 py-3 font-semibold transition-colors ${
          highlighted
            ? 'bg-crypto-500 text-bg hover:bg-crypto-600'
            : 'border border-border bg-bg-elevated text-text hover:border-crypto-500'
        }`}
      >
        Elegir {plan.name}
      </Link>
    </div>
  )
}
