// Hardcoded plans para Fase 0/1 — swap a DB cuando migrations estén aplicadas.
// Mantener sincronizado con supabase/migrations/20260503000002_seed_plans.sql

import type { Plan } from '@/shared/types/database'

export const HARDCODED_PLANS: ReadonlyArray<
  Pick<
    Plan,
    'slug' | 'name' | 'price_usd_monthly' | 'price_usd_annual' | 'features' | 'sort_order'
  >
> = [
  {
    slug: 'starter',
    name: 'Starter',
    price_usd_monthly: 29,
    price_usd_annual: 290,
    features: ['Stack base web3', '1 agente IA', 'Soporte por email'],
    sort_order: 1,
  },
  {
    slug: 'pro',
    name: 'Pro',
    price_usd_monthly: 89,
    price_usd_annual: 890,
    features: [
      'Stack completo',
      '3 agentes IA',
      'Acceso a comunidad',
      'Soporte prioritario',
    ],
    sort_order: 2,
  },
  {
    slug: 'scale',
    name: 'Scale',
    price_usd_monthly: 199,
    price_usd_annual: 1990,
    features: [
      'Stack ilimitado',
      'Agentes IA ilimitados',
      'Comunidad + cursos',
      'Soporte dedicado',
    ],
    sort_order: 3,
  },
] as const
