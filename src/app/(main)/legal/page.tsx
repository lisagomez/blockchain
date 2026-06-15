import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Disclosure legal — Avatar 0 Tech',
  description: 'Modelo no-custodial y cumplimiento Ley FinTech MX 2018.',
}

export default function LegalPage() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-16 text-text">
      <h1 className="text-4xl font-bold">Disclosure legal</h1>
      <p className="mt-2 text-sm text-text-dim">Última actualización: 3 de mayo de 2026</p>

      <h2 className="mt-10 text-2xl font-semibold">Modelo no-custodial</h2>
      <p className="mt-4 text-text-muted">
        Avatar 0 Tech opera exclusivamente bajo modelo <strong>no-custodial</strong>:
      </p>
      <ul className="mt-4 list-disc space-y-2 pl-6 text-text-muted">
        <li>El usuario firma transacciones desde su propia wallet.</li>
        <li>
          Los fondos USDC viajan directamente desde la account del usuario a la
          dirección del negocio en la blockchain Base.
        </li>
        <li>
          Avatar 0 Tech <strong>nunca</strong> tiene control, custodia ni acceso a las
          llaves privadas, fondos o activos digitales del usuario.
        </li>
      </ul>

      <h2 className="mt-10 text-2xl font-semibold">Marco regulatorio (México)</h2>
      <ul className="mt-4 list-disc space-y-2 pl-6 text-text-muted">
        <li>
          <strong>Ley FinTech MX 2018, Art. 30</strong>: el modelo de pago directo
          cliente → wallet de negocio no constituye actividad de intermediación
          financiera regulada.
        </li>
        <li>
          <strong>LFPIORPI</strong>: monitoreo de transacciones que superen 210 UMA
          (~$1,180 USD) para reporte a UIF.
        </li>
        <li>No requiere licencia CNBV.</li>
        <li>No aplica KYC obligatorio bajo el monto umbral.</li>
      </ul>

      <h2 className="mt-10 text-2xl font-semibold">Estándares ISO adoptados</h2>
      <ul className="mt-4 list-disc space-y-2 pl-6 text-text-muted">
        <li>
          <strong>ISO 22739:2024</strong> — terminología blockchain consistente en
          docs y código.
        </li>
        <li>
          <strong>ISO/TR 23244:2020</strong> — lineamientos de privacidad y PII en
          DLT (ver Aviso de privacidad).
        </li>
      </ul>

      <h2 className="mt-10 text-2xl font-semibold">Riesgos del usuario</h2>
      <p className="mt-4 text-text-muted">
        Las transacciones blockchain son <strong>irreversibles</strong>. Avatar 0 Tech
        no puede revertir, modificar ni recuperar pagos enviados a una dirección
        equivocada por error del usuario. Verifica la dirección receptora antes de
        confirmar cada transacción.
      </p>

      <h2 className="mt-10 text-2xl font-semibold">Pagos fiat (Polar)</h2>
      <p className="mt-4 text-text-muted">
        Polar.sh actúa como Merchant of Record para pagos con tarjeta / PayPal /
        Apple Pay, gestionando IVA y compliance fiscal de la transacción. Sus
        términos aplican adicionalmente a los nuestros.
      </p>
    </article>
  )
}
