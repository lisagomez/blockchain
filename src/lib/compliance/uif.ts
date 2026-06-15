// LFPIORPI / Ley FinTech MX — Reporte a UIF para transacciones > 210 UMA.
// 1 UMA 2026 ≈ $113 MXN ≈ $5.6 USD → 210 UMA ≈ $1,180 USD.
// Marcamos la transacción como `uif_reportable=true` para reporte mensual.

export const UIF_THRESHOLD_USD = 1180

export function isUifReportable(amountUsd: number): boolean {
  return amountUsd >= UIF_THRESHOLD_USD
}
