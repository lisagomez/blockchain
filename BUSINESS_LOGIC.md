# BUSINESS_LOGIC.md - Avatar 0 Tech

> Generado por SaaS Factory | Fecha: 2026-05-03

## 1. Problema de Negocio

**Dolor:** Fricción del usuario al realizar pagos con criptomoneda USDC para la compra de activos digitales (licencias de software web3). No existe solución optimizada — se construye desde cero con la base correcta.

**Costo actual:** Oportunidad perdida. Cada punto de fricción en el checkout representa startups web3 que abandonan antes de comprar.

---

## 2. Solución

**Propuesta de valor:** Un stack tecnológico que automatiza procesos web3 con agentes autónomos y automejorables para el desarrollador sin experiencia en blockchain.

**Flujo principal (Happy Path):**
1. La startup web3 entra a la plataforma y selecciona un plan de licencia
2. Elige método de pago: **USDC** (on-chain, directo a wallet) o **Polar** (tarjeta/PayPal/Apple Pay)
3. Completa el checkout con fricción mínima (diseño paychain: dark, verde crypto / morado Polar)
4. El sistema confirma el pago automáticamente (tx hash on-chain o webhook Polar)
5. Se activa el acceso instantáneo: dashboard + agentes IA + comunidad + cursos

**Referencia de diseño:** `crypto_payment_gateway.html` — tema oscuro, `#00e5a0` crypto, `#7c5cfc` Polar, nombre interno "paychain".

---

## 3. Usuario Objetivo

**Rol:** Fundadores y desarrolladores de startups web3 sin experiencia profunda en blockchain.

**Contexto:** Quieren automatizar procesos web3 con agentes IA sin necesidad de saber Solidity ni infraestructura blockchain. Buscan herramientas que funcionen desde el día 1.

---

## 4. Modelo de Precios

| Plan | Mensual | Anual (2 meses gratis) | Incluye |
|------|---------|------------------------|---------|
| **Starter** | $29/mes | $290/año | Stack base + 1 agente IA |
| **Pro** | $89/mes | $890/año | Stack completo + 3 agentes + comunidad |
| **Scale** | $199/mes | $1,990/año | Stack ilimitado + agentes + comunidad + cursos |

**Pago híbrido:**
- **USDC** → directo a wallet del negocio (sin custodio, sin KYC obligatorio bajo Ley FinTech 2018)
- **Polar** → tarjeta de crédito / PayPal / Apple Pay / Link

**Compliance:** Bajo la Ley FinTech MX 2018 Art. 30 + LFPIORPI, el modelo de pago directo (cliente → wallet) NO requiere licencia CNBV ni KYC obligatorio. Solo monitoreo de transacciones > 210 UMA (~$1,180 USD) para reporte a UIF.

---

## 5. Métricas de Éxito (KPIs)

| Métrica | Valor objetivo |
|---------|----------------|
| **CAC blended** | $40–$100 (orgánico-first: Discord, X, referidos) |
| **LTV** (Plan Pro, 18 meses) | $1,335 |
| **LTV:CAC ratio** | 19:1 (benchmark SaaS = 3:1) |
| **Payback period** | ~5 semanas |
| **Churn mensual** | 1–2% (con comunidad activa) |
| **Margen bruto por cliente** | 74% |
| **Retención mensual/cliente** | $8–$20 (infra + soporte + contenido) |

**KPI de primera versión:** Procesar el primer pago híbrido (USDC + Polar) y activar acceso automáticamente en menos de 60 segundos, sin intervención manual.

---

## 6. Arquitectura de Datos

**Input:**
- Email del comprador
- Selección de plan (Starter / Pro / Scale)
- Método de pago (USDC wallet address o datos Polar)
- TX hash (pagos USDC) o Payment ID (pagos Polar)

**Output:**
- Licencia activada con fecha de expiración
- Acceso a dashboard con agentes IA habilitados
- Acceso a comunidad (Plan Pro+)
- Acceso a cursos (Plan Scale / fases futuras)
- Email de confirmación + recibo

**Storage (Supabase tables):**
- `profiles` — datos del usuario (id, email, wallet_address, created_at)
- `plans` — definición de planes (id, name, price_monthly, price_annual, features)
- `licenses` — licencias compradas (id, user_id, plan_id, status, expires_at, payment_method)
- `transactions` — registro de pagos (id, license_id, amount_usd, method, tx_hash, polar_id, status, created_at)
- `agents` — agentes IA por licencia (id, license_id, name, status, config) [fase 2]
- `community_members` — acceso a comunidad (id, user_id, joined_at) [fase 2]
- `courses` — catálogo de cursos (id, title, content, plan_required) [fase 3]
- `enrollments` — inscripciones a cursos (id, user_id, course_id, progress) [fase 3]

---

## 7. Especificación Técnica

### Features a Implementar (Feature-First)

```
src/features/
├── auth/           # Email/Password (Supabase) + perfil + wallet address
├── checkout/       # Pago híbrido: USDC on-chain + Polar webhooks
├── licenses/       # Gestión y activación automática de licencias
├── dashboard/      # Panel principal del usuario + estado de agentes
├── agents/         # Agentes IA: activación, config, monitoreo [fase 2]
├── community/      # Acceso a comunidad [fase 2]
└── courses/        # Cursos + progreso [fase 3]
```

### Stack Confirmado

| Capa | Tecnología |
|------|------------|
| **Framework** | Next.js 16 + React 19 + TypeScript |
| **Estilos** | Tailwind CSS 4 + diseño "paychain" (dark, verde/morado) |
| **Backend** | Supabase (Auth + DB + RLS) |
| **Pagos crypto** | USDC on-chain (Base / Polygon) vía ethers.js o wagmi |
| **Pagos fiat** | Polar (webhooks para activación automática) |
| **Validación** | Zod |
| **Estado** | Zustand |
| **Testing** | Playwright CLI |
| **Deploy** | Vercel |

### Próximos Pasos

**Fase 1 — Core MVP**
- [ ] Configurar Supabase (tablas + RLS)
- [ ] Implementar Auth (Email/Password)
- [ ] Página de pricing (3 planes)
- [ ] Checkout híbrido USDC + Polar
- [ ] Activación automática de licencia post-pago
- [ ] Dashboard básico del usuario

**Fase 2 — Comunidad + Agentes**
- [ ] Panel de agentes IA
- [ ] Módulo de comunidad
- [ ] Onboarding guiado

**Fase 3 — Cursos**
- [ ] Catálogo de cursos
- [ ] Progreso y certificados
- [ ] Integración con licencia

---

*Avatar 0 Tech — Automatiza el futuro web3, hoy.*
