import { cookies } from 'next/headers';
import { createAdminClient } from '@/lib/supabase/admin';
import type { Database } from '@/lib/supabase/types';

type AdminSessionInsert = Database['public']['Tables']['admin_sessions']['Insert'];

const SESSION_COOKIE_NAME = 'admin_session';
const SESSION_DURATION_MS = 24 * 60 * 60 * 1000; // 24 hours

// Generate a secure random token
function generateToken(): string {
  const array = new Uint8Array(32);
  crypto.getRandomValues(array);
  return Array.from(array, (byte) => byte.toString(16).padStart(2, '0')).join('');
}

// Hash password using PBKDF2 (Web Crypto API)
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

// Verify password against stored hash
// Expected format: salt:hash
export async function verifyAdminPassword(password: string): Promise<boolean> {
  const storedHash = process.env.ADMIN_PASSWORD_HASH;
  if (!storedHash) {
    console.error('ADMIN_PASSWORD_HASH environment variable not set');
    return false;
  }

  const [salt, expectedHash] = storedHash.split(':');
  if (!salt || !expectedHash) {
    console.error('Invalid ADMIN_PASSWORD_HASH format. Expected: salt:hash');
    return false;
  }

  const computedHash = await hashPassword(password, salt);
  return computedHash === expectedHash;
}

// Generate a password hash (utility for setup)
export async function generatePasswordHash(password: string): Promise<string> {
  const salt = generateToken().substring(0, 16);
  const hash = await hashPassword(password, salt);
  return `${salt}:${hash}`;
}

// Create a new admin session
export async function createAdminSession(
  ipAddress?: string,
  userAgent?: string
): Promise<{ token: string; expiresAt: Date } | null> {
  const supabase = createAdminClient();
  const token = generateToken();
  const expiresAt = new Date(Date.now() + SESSION_DURATION_MS);

  const insertData: AdminSessionInsert = {
    token,
    ip_address: ipAddress || null,
    user_agent: userAgent || null,
    expires_at: expiresAt.toISOString(),
  };

  const { error } = await supabase.from('admin_sessions').insert(insertData);

  if (error) {
    console.error('Failed to create admin session:', error);
    return null;
  }

  return { token, expiresAt };
}

// Validate an admin session token
export async function validateAdminSession(token: string): Promise<boolean> {
  if (!token) return false;

  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('admin_sessions')
    .select('*')
    .eq('token', token)
    .single();

  if (error || !data) return false;

  const expiresAt = new Date(data.expires_at);
  if (expiresAt < new Date()) {
    // Session expired, delete it
    await supabase.from('admin_sessions').delete().eq('token', token);
    return false;
  }

  return true;
}

// Delete an admin session (logout)
export async function deleteAdminSession(token: string): Promise<void> {
  const supabase = createAdminClient();
  await supabase.from('admin_sessions').delete().eq('token', token);
}

// Get session token from cookies (for server components)
export async function getSessionToken(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get(SESSION_COOKIE_NAME)?.value || null;
}

// Check if current request is authenticated (for server components)
export async function isAuthenticated(): Promise<boolean> {
  const token = await getSessionToken();
  if (!token) return false;
  return validateAdminSession(token);
}

// Set session cookie
export async function setSessionCookie(token: string, expiresAt: Date): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    expires: expiresAt,
    path: '/',
  });
}

// Clear session cookie
export async function clearSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}

// Clean up expired sessions (can be called periodically)
export async function cleanupExpiredSessions(): Promise<void> {
  const supabase = createAdminClient();
  await supabase
    .from('admin_sessions')
    .delete()
    .lt('expires_at', new Date().toISOString());
}
