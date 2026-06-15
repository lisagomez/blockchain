import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen">
      <header className="border-b border-border bg-bg/80 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2 text-lg font-bold text-text">
            <span className="text-crypto-500">▲</span>
            <span>Avatar 0 Tech</span>
          </Link>
          <div className="flex items-center gap-6 text-sm">
            <Link href="/pricing" className="text-text-muted hover:text-text">
              Precios
            </Link>
            <Link
              href="/login"
              className="rounded-lg border border-border px-4 py-2 text-text hover:border-crypto-500"
            >
              Login
            </Link>
          </div>
        </nav>
      </header>

      <section className="px-6 py-32">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-6xl font-bold text-text">
            Automatiza el futuro <span className="text-crypto-500">web3</span>, hoy.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-xl text-text-muted">
            Stack tecnológico con agentes IA para fundadores web3 sin experiencia en
            blockchain. Paga con USDC on-chain o Polar.
          </p>
          <div className="mt-10 flex justify-center gap-4">
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center rounded-xl bg-crypto-500 px-8 py-4 font-semibold text-bg hover:bg-crypto-600"
            >
              Ver planes
            </Link>
            <Link
              href="/signup"
              className="inline-flex items-center justify-center rounded-xl border border-border bg-bg-elevated px-8 py-4 font-semibold text-text hover:border-crypto-500"
            >
              Crear cuenta
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
