/* Contenido del deck Titaniumorphism para Avatar 0 Tech.
 * KPIs derivados de BUSINESS_LOGIC.md (sección 5). */

export type Kpi = {
  /** Si está presente, el numeral hace count-up de 0 → number. */
  number?: number
  prefix?: string
  suffix?: string
  /** Valor estático cuando no aplica count-up (ej. ratios). */
  static?: string
  label: string
  note: string
}

export const titleSlide = {
  wordmark: 'Avatar 0 Tech',
  kicker: 'Pasarela de pago híbrida web3',
  /** Tres pesos de énfasis: acento = la victoria, metal = la prueba, dim = la negación. */
  tagline: {
    lead: 'El stack que cobra en ',
    accent: 'USDC y Polar',
    mid: ' y activa el acceso ',
    metal: 'en segundos',
    dim: ', sin intervención manual.',
  },
}

export const kpiSlide = {
  kicker: 'El valor, en números · objetivo V1',
  kpis: [
    {
      prefix: '< ',
      number: 60,
      suffix: ' s',
      label: 'Activación automática',
      note: 'del pago híbrido al acceso · sin manos',
    },
    {
      static: '19:1',
      label: 'LTV : CAC',
      note: 'benchmark SaaS = 3:1',
    },
    {
      number: 74,
      suffix: '%',
      label: 'Margen bruto',
      note: 'por cliente · infra + soporte + contenido',
    },
  ] satisfies Kpi[],
}

export const deckMeta = {
  watermark: 'Avatar 0 Tech',
  metaLine: 'Pasarela USDC + Polar · paychain',
}
