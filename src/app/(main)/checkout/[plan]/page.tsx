import { notFound } from 'next/navigation'
import { HARDCODED_PLANS } from '@/features/checkout/data/plans'
import { OrderSummary } from '@/features/checkout/components/OrderSummary'
import { CheckoutClient } from '@/features/checkout/components/CheckoutClient'
import type { BillingCycle } from '@/shared/types/database'

type Params = Promise<{ plan: string }>
type SearchParams = Promise<{ cycle?: string }>

export default async function CheckoutPage({
  params,
  searchParams,
}: {
  params: Params
  searchParams: SearchParams
}) {
  const { plan: planSlug } = await params
  const { cycle: cycleParam } = await searchParams

  const plan = HARDCODED_PLANS.find((p) => p.slug === planSlug)
  if (!plan) notFound()

  const cycle: BillingCycle = cycleParam === 'annual' ? 'annual' : 'monthly'

  return (
    <main className="min-h-screen px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-bold text-text">Completar suscripción</h1>
        <p className="mt-2 text-text-muted">
          Plan <strong className="text-text">{plan.name}</strong> ·{' '}
          {cycle === 'annual' ? 'Anual' : 'Mensual'}
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_360px]">
          <div>
            <h2 className="mb-4 text-sm font-medium uppercase tracking-wide text-text-muted">
              Método de pago
            </h2>
            <CheckoutClient plan={plan} cycle={cycle} />
          </div>
          <OrderSummary plan={plan} cycle={cycle} />
        </div>
      </div>
    </main>
  )
}
