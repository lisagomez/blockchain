import Link from 'next/link'

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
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
            <Link href="/dashboard" className="text-text-muted hover:text-text">
              Dashboard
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
      <main>{children}</main>

      <footer className="mt-20 border-t border-border bg-bg-elevated">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-8 text-sm text-text-muted sm:flex-row sm:items-center">
          <span>© 2026 Avatar 0 Tech · Modelo no-custodial</span>
          <div className="flex gap-6">
            <Link href="/pricing" className="hover:text-text">
              Precios
            </Link>
            <Link href="/privacy" className="hover:text-text">
              Privacidad
            </Link>
            <Link href="/legal" className="hover:text-text">
              Legal
            </Link>
            <span className="text-text-dim">ISO 22739:2024 · ISO/TR 23244</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
