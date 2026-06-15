# Glossary — Avatar 0 Tech

Terminología del proyecto alineada con **ISO 22739:2024** (Blockchain and distributed ledger technologies — Vocabulary).

> Esta norma es referencial (no certificable). Se adopta para que código, BD, UI y documentación hablen un mismo idioma.

---

## Core blockchain

| Término | Definición ISO (resumida) | Uso en el proyecto |
|---------|---------------------------|---------------------|
| **Blockchain** | Distributed ledger compuesto de bloques encadenados criptográficamente. | "Base" es nuestra blockchain única en Fase 1. |
| **Distributed ledger (DLT)** | Registro replicado, compartido y sincronizado entre múltiples nodos. | Sinónimo amplio de blockchain en este contexto. |
| **Block** | Estructura de datos que agrupa transacciones validadas y referencia al bloque anterior. | Esperamos `MIN_CONFIRMATIONS = 3` bloques. |
| **Transaction** | Registro inmutable de transferencia de valor o datos. Identificada por su `transaction hash`. | Tabla `transactions`, columna `tx_hash`. |
| **Transaction hash (tx hash)** | Identificador único de una transacción, resultado de aplicar una hash function. | `transactions.tx_hash`. Único globalmente. |
| **Block confirmation** | Cada bloque adicional minado después del bloque que contiene la transacción. | Validación: `latest - tx.blockNumber >= MIN_CONFIRMATIONS`. |
| **Finality** | Propiedad por la cual una transacción es irreversible. | Base alcanza finality práctica en ~12s. |
| **Reorg (reorganization)** | Reemplazo de la cadena local por una más larga. | Consideración: esperar finality real, no solo 1 confirmación. |

---

## Identity & accounts

| Término | Definición ISO | Uso en el proyecto |
|---------|---------------|---------------------|
| **Account** | Entidad on-chain identificada por una `address`, capaz de firmar transacciones. | Tabla `profiles.account_address`. |
| **Address** | Identificador alfanumérico (en EVM: 20 bytes hex con prefijo `0x`) que referencia una account. | `0x...` formato. |
| **Externally Owned Account (EOA)** | Account controlada por una llave privada. | `profiles.account_type = 'eoa'` (default). |
| **Smart account / Smart contract account** | Account cuya lógica está implementada en un smart contract (ERC-4337) o delegada (EIP-7702). | `profiles.account_type = 'smart_account'` (Fase 2). |
| **Wallet** | Software o hardware que **gestiona** llaves privadas y construye transacciones. | UI: "Conecta tu wallet". Internamente: la *account*, no la wallet. |
| **Private key / Public key** | Par criptográfico para firmar (privada) y verificar (pública) transacciones. | Nunca tocadas por nuestra app — modelo no-custodial. |
| **Signing** | Proceso de generar firma criptográfica con la private key. | Usuario firma desde su wallet (RainbowKit). |
| **EIP-712** | Estándar de signing de typed structured data en Ethereum. | No usado en Fase 1. Reservado para futuros flows. |

---

## Tokens & assets

| Término | Definición ISO | Uso en el proyecto |
|---------|---------------|---------------------|
| **Token** | Representación on-chain de un activo. | USDC es un token ERC-20. |
| **Fungible token** | Token intercambiable 1:1 (cada unidad es idéntica). | USDC. |
| **Stablecoin** | Token con valor anclado a un activo de referencia (ej: USD). | USDC anclado 1:1 a USD. |
| **ERC-20** | Estándar Ethereum para tokens fungibles. Define `transfer`, `balanceOf`, etc. | USDC implementa ERC-20. |
| **Decimals** | Cantidad de decimales del token. Para USDC = 6. | `USDC_DECIMALS = 6`. Crítico — no usar 18. |
| **Transfer event** | Evento emitido por el contrato ERC-20 al mover tokens. | Validamos vía `parseEventLogs` en `verify-tx`. |

---

## Networks

| Término | Definición ISO | Uso en el proyecto |
|---------|---------------|---------------------|
| **Mainnet** | Red de producción de una blockchain. | `Base mainnet` (chainId 8453). |
| **Testnet** | Red de pruebas con tokens sin valor real. | `Base Sepolia` para QA. |
| **Layer 1 (L1)** | Blockchain base (ej: Ethereum mainnet). | No usamos L1 directamente. |
| **Layer 2 (L2)** | Blockchain construida encima de L1, hereda su seguridad. | Base es un L2 de Ethereum. |
| **Chain ID** | Identificador numérico único de una network. Previene replay cross-chain. | `CHAIN_ID = 8453` (Base). Validado en `verify-tx`. |

---

## Smart contracts

| Término | Definición ISO | Uso en el proyecto |
|---------|---------------|---------------------|
| **Smart contract** | Programa autónomo desplegado on-chain. | Usamos USDC oficial (`0x833589...`). No desplegamos contratos propios. |
| **Contract address** | Address de un smart contract (no de un EOA). | `USDC_BASE` hardcoded. Nunca leído de input. |
| **ABI** | Interfaz binaria del contrato. Define funciones llamables. | `erc20Abi` de viem. |

---

## Consensus & roles

| Término | Definición ISO | Uso en el proyecto |
|---------|---------------|---------------------|
| **Consensus mechanism** | Algoritmo por el cual los nodos acuerdan el estado. | Base usa OP-Stack rollup con consensus delegado a Ethereum L1. |
| **Validator / Sequencer** | Entidad que produce bloques. | En Base: el sequencer de Coinbase. |
| **Node** | Computadora que participa en la network. | No corremos nodo — usamos Alchemy RPC. |

---

## Project-specific

| Término | Definición proyecto |
|---------|---------------------|
| **License** (interno) | Suscripción activa de un user a un plan. Tabla `licenses`. No es un asset on-chain. |
| **Plan** (interno) | Tier de suscripción (Starter/Pro/Scale). |
| **Hybrid checkout** | Flow de pago que ofrece USDC on-chain y Polar fiat. |
| **Non-custodial** | Modelo donde el usuario controla sus llaves; los fondos van directo a la business address sin intermediarios. |
| **Idempotency** | Propiedad por la cual ejecutar una operación múltiples veces produce el mismo resultado. Asegurada vía UNIQUE en `tx_hash` y `polar_payment_id`. |

---

## Referencias

- ISO 22739:2024 — *Blockchain and distributed ledger technologies — Vocabulary* (2ª edición). https://www.iso.org/standard/82208.html
- ISO/TR 23244:2020 — *Privacy and personally identifiable information protection considerations*. https://www.iso.org/standard/75061.html
- EEA EthTrust Security Levels Specification v3 (mar 2025). https://entethalliance.org/specs/ethtrust-sl/
- EIP-7702 — Set EOA account code (live mayo 2025, Pectra).
- ERC-4337 — Account Abstraction Using Alt Mempool.
