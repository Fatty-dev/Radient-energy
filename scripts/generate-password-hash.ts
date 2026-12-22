/**
 * Password Hash Generator for Admin Panel
 *
 * Usage:
 *   npx tsx scripts/generate-password-hash.ts YOUR_PASSWORD
 *
 * This will output a hash in the format: salt:hash
 * Add this to your .env.local as: ADMIN_PASSWORD_HASH=salt:hash
 */

async function hashPassword(password: string, salt: string): Promise<string> {
  const encoder = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    encoder.encode(password),
    'PBKDF2',
    false,
    ['deriveBits']
  );

  const derivedBits = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: encoder.encode(salt),
      iterations: 100000,
      hash: 'SHA-256',
    },
    keyMaterial,
    256
  );

  return Array.from(new Uint8Array(derivedBits), (byte) =>
    byte.toString(16).padStart(2, '0')
  ).join('');
}

function generateSalt(): string {
  const array = new Uint8Array(16);
  crypto.getRandomValues(array);
  return Array.from(array, (byte) => byte.toString(16).padStart(2, '0')).join('').substring(0, 16);
}

async function main() {
  const password = process.argv[2];

  if (!password) {
    console.error('Usage: npx tsx scripts/generate-password-hash.ts YOUR_PASSWORD');
    process.exit(1);
  }

  const salt = generateSalt();
  const hash = await hashPassword(password, salt);
  const result = `${salt}:${hash}`;

  console.log('\n=== Admin Password Hash Generator ===\n');
  console.log('Add this to your .env.local file:\n');
  console.log(`ADMIN_PASSWORD_HASH=${result}`);
  console.log('\n=====================================\n');
}

main().catch(console.error);
