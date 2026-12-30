const ITERATIONS = 120_000
const encoder = new TextEncoder()

function toBase64(bytes: Uint8Array): string {
  let binary = ''
  for (const byte of bytes) binary += String.fromCharCode(byte)
  return btoa(binary)
}

function fromBase64(value: string): Uint8Array {
  return Uint8Array.from(atob(value), (character) => character.charCodeAt(0))
}

async function derivePinHash(pin: string, salt: Uint8Array): Promise<Uint8Array> {
  const key = await crypto.subtle.importKey('raw', encoder.encode(pin), 'PBKDF2', false, ['deriveBits'])
  const saltBuffer = new ArrayBuffer(salt.byteLength)
  new Uint8Array(saltBuffer).set(salt)
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: saltBuffer, iterations: ITERATIONS, hash: 'SHA-256' }, key, 256)
  return new Uint8Array(bits)
}

export async function createParentPin(pin: string): Promise<{ parentPinSalt: string; parentPinHash: string }> {
  if (!/^\d{4,8}$/.test(pin)) throw new Error('PIN-ul trebuie să conțină între 4 și 8 cifre.')
  const salt = crypto.getRandomValues(new Uint8Array(16))
  const hash = await derivePinHash(pin, salt)
  return { parentPinSalt: toBase64(salt), parentPinHash: toBase64(hash) }
}

export async function verifyParentPin(pin: string, saltValue: string, hashValue: string): Promise<boolean> {
  if (!/^\d{4,8}$/.test(pin)) return false
  try {
    const expected = fromBase64(hashValue)
    const actual = await derivePinHash(pin, fromBase64(saltValue))
    if (actual.length !== expected.length) return false
    let difference = 0
    for (let index = 0; index < actual.length; index += 1) difference |= actual[index] ^ expected[index]
    return difference === 0
  } catch {
    return false
  }
}
