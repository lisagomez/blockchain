'use client'

import { useState } from 'react'
import type { BillingCycle, PaymentMethod } from '@/shared/types/database'
import { WalletProviders } from '@/app/providers'
import { PaymentMethodTabs } from './PaymentMethodTabs'
import { UsdcCheckout } from './UsdcCheckout'
import { PolarCheckout } from './PolarCheckout'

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
}

export function CheckoutClient({ plan, cycle }: Props) {
  const [method, setMethod] = useState<PaymentMethod>('usdc')
  const amountUsd = cycle === 'monthly' ? plan.price_usd_monthly : plan.price_usd_annual

  return (
    <WalletProviders>
      <div className="space-y-6">
        <PaymentMethodTabs value={method} onChange={setMethod} />

        {method === 'usdc' ? (
          <UsdcCheckout amountUsd={amountUsd} planSlug={plan.slug} cycle={cycle} />
        ) : (
          <PolarCheckout amountUsd={amountUsd} planSlug={plan.slug} cycle={cycle} />
        )}
      </div>
    </WalletProviders>
  )
}
