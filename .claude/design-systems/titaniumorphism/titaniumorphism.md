# Titaniumorphism

> Lenguaje visual premium y cinematográfico para **presentaciones y piezas de motion**
> de fiscal / legal-tech. Objetos de titanio cepillado flotando en espacio grafito
> casi negro, unidos por un grafo luminoso. **Un** acento azul = verdad/energía; ámbar
> SOLO para el problema/riesgo. Sobrio, caro, ingenierizado, confiable.

Extraído del film del producto *Grafo*. Úsalo para pitch decks, slides, headers de sección,
pantallas de KPI/impacto, one-pagers o videos animados cuando se pida el look
**"titaniumorphism" / "titanium" / "Grafo"**.

---

## Cómo usar en este proyecto

**1. Tokens en el app (Next.js)** — copiados a `src/styles/titaniumorphism/`:

```tsx
// Importar SOLO en una superficie de presentación (deck/slide), nunca en el layout global.
import '@/styles/titaniumorphism/index.css'

<div style={{ background: 'var(--surface-page)', color: 'var(--text-hi)',
              fontFamily: 'var(--font-body)' }}>…</div>
```

Los tokens solo declaran custom properties bajo `:root`; son aditivos y conviven con el
tema *paychain* de `globals.css` sin pisarlo.

**2. Slides y componentes de referencia** (en esta carpeta):
- `slides/` — frames 16:9 listos: `TitleSlide`, `StatSlide`, `LineageSlide`, `ClosingSlide`. Copia, cambia copy, listo.
- `components/presentation/` — primitivas React: `MetalHeading`, `Kicker`, `GlassChip`, `KPIStat`, `MetalNode` (cada una con `.d.ts` y `.prompt.md`).
- `guidelines/` — specimen cards de tipografía, color, metal, glass, grafo.
- `Grafo.scenes.jsx` + `Grafo - Video.dc.html` — referencia de motion (arco de 62s, 6 escenas).

---

## El look en una frase

Objetos de **titanio cepillado** (nodos, wordmarks, numerales) en espacio **grafito** casi
negro, conectados por un **grafo luminoso**. Un acento azul = verdad/energía; ámbar = el
problema. Movimiento lento cinematográfico, mucho espacio negativo, **la evidencia en monospace**.

## Tokens clave

| Categoría | Token | Valor / uso |
|-----------|-------|-------------|
| Fondo | `--surface-page` | Radial grafito (`#1d232a → #0a0c0f`). Nunca plano. |
| Metal | `--metal` | Gradiente diagonal multi-stop. Clip a texto o relleno de nodos. |
| Cara de nodo | `--metal-face` | Radial oscuro para el interior del nodo metálico. |
| Acento | `--accent` `#5fa8e6` | Único hue. `--accent-hi`, `--accent-soft`, `--accent-line`. |
| Riesgo | `--risk` `#e0915a`, `--risk-hot` | SOLO para el beat del problema. |
| Glass | `--glass-fill` + `--blur-glass` + `--shadow-glass` | Inset highlight de 1px obligatorio. |
| Sombra metal | `--shadow-metal` | Borde superior brillante + undercut oscuro + drop. |
| Glow | `--glow-accent` | En edges activos / numerales / subrayados. |
| Atmósfera | `--vignette`, `--brushed` | Viñeta + hatch metálico ~5%. |
| Tipos | `--font-display` Sora · `--font-body` Manrope · `--font-mono` JetBrains Mono | Mono = "evidencia". |
| Motion | `--ease-out`, `--dur-reveal` (700ms), `--dur-scene` (850ms) | Sin bounce en contenido. |

## Reglas no negociables

- **Un solo acento.** Azul = verdad/energía. Ámbar SOLO para el problema. Nunca un segundo acento.
- **El fondo nunca es plano** — `--surface-page` + hatch cepillado + viñeta + grano. Algo siempre deriva.
- **El metal es un gradiente, no un color** — clip `--metal` a texto en displays/numerales; nodos con `--metal` + `--metal-face` + `--shadow-metal`.
- **El glass necesita el inset highlight** — la línea blanca de 1px en `--shadow-glass` es lo que lo vende.
- **La evidencia es monospace** — kickers, source tags, numerales KPI, labels de lineage → JetBrains Mono.
- **Tres pesos de énfasis** por frase: acento = la victoria, metal = la prueba, steel-dim = la negación, ámbar = el problema.
- **El grafo es el hilo conductor** — deriva ambiental detrás de todo; tangle (ámbar) = problema; cadena limpia (acento) = solución/prueba.
- **Sin emoji. Sin relleno. Sin set de iconos** — el único glifo es el diamante metálico. Si hace falta un icono funcional, thin-stroke (Lucide 1.5px) tintado `--text-steel`.
- **Escala big-screen** — nada por debajo de 18px en un escenario de 1920; numerales KPI enormes.

## Voz / contenido

Autoritativa, calmada, precisa. Hablamos en *certeza*, no hype. Español LatAm. El producto es un
**copiloto**, nunca un oráculo. Sentence case para frases; UPPERCASE solo para kickers mono. Los
**números cargan el argumento**: el dato grande en mono, anotado pequeño (`< 45 s` → "−90% vs. manual").

## No hacer

- Fondos rainbow, segundo acento, cards con drop-shadow pesado, cajas con borde-izquierdo de acento.
- Metal como gris plano. Displays en Manrope.
- Rellenar con stats/iconos dummy. Mil "no" por cada "sí".

---

*Fuente original: pack "Titaniumorphism Presentations" (`SKILL.md`, `readme.md` en esta carpeta).*
