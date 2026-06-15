import { createHmac, timingSafeEqual } from 'node:crypto'

export function verifyAlchemySignature(
  rawBody: string,
  signatureHeader: string | null
): boolean {
  if (!signatureHeader) return false

  const signingKey = process.env.ALCHEMY_WEBHOOK_SIGNING_KEY
  if (!signingKey) {
    throw new Error('Missing ALCHEMY_WEBHOOK_SIGNING_KEY')
  }

  const expected = createHmac('sha256', signingKey).update(rawBody, 'utf8').digest('hex')
  const expectedBuf = Buffer.from(expected, 'hex')
  const actualBuf = Buffer.from(signatureHeader, 'hex')

  if (expectedBuf.length !== actualBuf.length) return false
  return timingSafeEqual(expectedBuf, actualBuf)
}
