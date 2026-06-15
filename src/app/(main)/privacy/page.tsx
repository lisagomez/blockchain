import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Aviso de privacidad — Avatar 0 Tech',
  description:
    'Tratamiento de datos personales bajo LFPDPPP (México) y consideraciones ISO/TR 23244.',
}

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-16 text-text">
      <h1 className="text-4xl font-bold">Aviso de privacidad</h1>
      <p className="mt-2 text-sm text-text-dim">Última actualización: 3 de mayo de 2026</p>

      <p className="mt-6 text-text-muted">
        Avatar 0 Tech (en adelante, "el Responsable") opera bajo la Ley Federal de
        Protección de Datos Personales en Posesión de los Particulares (LFPDPPP,
        México) y adopta los lineamientos de <strong>ISO/TR 23244:2020</strong> para
        tratamiento de información personal en sistemas blockchain y DLT.
      </p>

      <h2 className="mt-10 text-2xl font-semibold">1. Datos que recolectamos</h2>
      <ul className="mt-4 list-disc space-y-2 pl-6 text-text-muted">
        <li>
          <strong>Email</strong>: para crear tu cuenta y enviarte recibos / soporte.
        </li>
        <li>
          <strong>Account address (dirección on-chain, ej. 0x…)</strong>: para vincular
          tus pagos USDC a tu licencia. Esta dirección es{' '}
          <strong>pública e inmutable</strong> en la blockchain.
        </li>
        <li>
          <strong>Metadatos de pago</strong>: tx hash (USDC), payment ID (Polar),
          monto, plan, fecha.
        </li>
      </ul>

      <h2 className="mt-10 text-2xl font-semibold">2. Modelo no-custodial</h2>
      <p className="mt-4 text-text-muted">
        Avatar 0 Tech <strong>nunca custodia tus fondos ni llaves privadas</strong>. Los
        pagos USDC viajan directamente desde tu wallet a la dirección de negocio,
        sin intermediarios. No aplica ISO/TR 23576 (security of digital asset
        custodians) ni licencia CNBV bajo Ley FinTech MX 2018 Art. 30.
      </p>

      <h2 className="mt-10 text-2xl font-semibold">3. Limitación inherente al borrado</h2>
      <p className="mt-4 text-text-muted">
        Las transacciones on-chain (<code className="text-crypto-500">tx_hash</code>,{' '}
        <code className="text-crypto-500">account_address</code>, montos) son{' '}
        <strong>públicas, replicadas e inmutables</strong>. No es técnicamente posible
        borrarlas de la blockchain. El derecho ARCO de cancelación (LFPDPPP Art. 28)
        aplica sólo a nuestra base de datos interna; los registros on-chain
        permanecen indefinidamente.
      </p>

      <h2 className="mt-10 text-2xl font-semibold">4. Cómo protegemos tus datos</h2>
      <ul className="mt-4 list-disc space-y-2 pl-6 text-text-muted">
        <li>Cifrado at-rest (Supabase Postgres + cifrado a nivel columna en datos sensibles).</li>
        <li>Cifrado en tránsito (HTTPS/TLS).</li>
        <li>Row Level Security: cada usuario solo accede a sus propios registros.</li>
        <li>Logs sin PII: nunca registramos email + dirección en plaintext juntos.</li>
        <li>Compliance OFAC: filtramos direcciones sancionadas antes de activar licencia.</li>
      </ul>

      <h2 className="mt-10 text-2xl font-semibold">5. Tus derechos (ARCO)</h2>
      <p className="mt-4 text-text-muted">
        Acceso, Rectificación, Cancelación, Oposición. Solicitudes a{' '}
        <a className="text-crypto-500 hover:underline" href="mailto:privacy@avatar0.tech">
          privacy@avatar0.tech
        </a>
        . Limitación: registros on-chain (ver §3).
      </p>

      <h2 className="mt-10 text-2xl font-semibold">6. Reporte UIF</h2>
      <p className="mt-4 text-text-muted">
        Conforme a Ley FinTech MX 2018 + LFPIORPI, transacciones que superen 210 UMA
        (~$1,180 USD) son reportadas a la Unidad de Inteligencia Financiera. Esto no
        implica KYC obligatorio bajo nuestro modelo de pago directo.
      </p>

      <h2 className="mt-10 text-2xl font-semibold">7. Contacto del Responsable</h2>
      <p className="mt-4 text-text-muted">
        Avatar 0 Tech ·{' '}
        <a className="text-crypto-500 hover:underline" href="mailto:privacy@avatar0.tech">
          privacy@avatar0.tech
        </a>
      </p>
    </article>
  )
}
