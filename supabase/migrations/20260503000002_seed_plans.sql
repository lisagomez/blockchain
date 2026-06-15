-- Seed: 3 planes Avatar 0 Tech (Starter, Pro, Scale)
-- Precios desde BUSINESS_LOGIC.md
-- polar_product_id_* se rellenan después desde el dashboard de Polar

insert into public.plans (slug, name, price_usd_monthly, price_usd_annual, features, sort_order)
values
  (
    'starter',
    'Starter',
    29,
    290,
    '[
      "Stack base web3",
      "1 agente IA",
      "Soporte por email"
    ]'::jsonb,
    1
  ),
  (
    'pro',
    'Pro',
    89,
    890,
    '[
      "Stack completo",
      "3 agentes IA",
      "Acceso a comunidad",
      "Soporte prioritario"
    ]'::jsonb,
    2
  ),
  (
    'scale',
    'Scale',
    199,
    1990,
    '[
      "Stack ilimitado",
      "Agentes IA ilimitados",
      "Comunidad + cursos",
      "Soporte dedicado"
    ]'::jsonb,
    3
  )
on conflict (slug) do nothing;
