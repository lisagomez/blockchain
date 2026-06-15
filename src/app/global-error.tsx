'use client'

/**
 * Error boundary global. Reemplaza la página `/_global-error` interna de Next,
 * cuyo prerender estático fallaba con `Cannot read properties of null
 * (reading 'useContext')` bajo React 19 + Next 16. Este componente solo renderiza
 * JSX estático (sin contextos), por lo que es SSG-safe.
 *
 * Debe declarar su propio <html>/<body>: sustituye al root layout cuando se activa.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html lang="es">
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          display: 'grid',
          placeItems: 'center',
          background: '#0a0e14',
          color: '#e8ecf2',
          fontFamily:
            "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
        }}
      >
        <div style={{ textAlign: 'center', padding: '0 24px', maxWidth: 480 }}>
          <p
            style={{
              margin: 0,
              fontSize: 13,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: '#00e5a0',
            }}
          >
            Error
          </p>
          <h1 style={{ margin: '12px 0 0', fontSize: 28, fontWeight: 700 }}>
            Algo salió mal
          </h1>
          <p style={{ margin: '12px 0 24px', color: '#8a93a3', lineHeight: 1.5 }}>
            Ocurrió un error inesperado. Puedes reintentar o volver al inicio.
            {error.digest ? (
              <span style={{ display: 'block', marginTop: 8, fontSize: 12, color: '#565e6c' }}>
                ref: {error.digest}
              </span>
            ) : null}
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
            <button
              onClick={() => reset()}
              style={{
                padding: '10px 20px',
                border: 'none',
                borderRadius: 10,
                cursor: 'pointer',
                fontWeight: 600,
                background: '#00e5a0',
                color: '#0a0e14',
              }}
            >
              Reintentar
            </button>
            <a
              href="/"
              style={{
                padding: '10px 20px',
                borderRadius: 10,
                textDecoration: 'none',
                fontWeight: 600,
                color: '#e8ecf2',
                border: '1px solid #232a36',
              }}
            >
              Ir al inicio
            </a>
          </div>
        </div>
      </body>
    </html>
  )
}
