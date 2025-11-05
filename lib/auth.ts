import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import { AdminModel } from './models';

const SECRET = new TextEncoder().encode(
  process.env.SESSION_SECRET || 'your-super-secret-session-key-change-this'
);

export async function createSession(adminId: string) {
  const token = await new SignJWT({ adminId })
    .setProtectedHeader({ alg: 'HS256' })
    .setExpirationTime('7d')
    .sign(SECRET);

  (await cookies()).set('session', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: '/',
  });
}

export async function getSession() {
  const sessionCookie = (await cookies()).get('session');
  if (!sessionCookie) return null;

  try {
    const { payload } = await jwtVerify(sessionCookie.value, SECRET);
    return payload.adminId as string;
  } catch {
    return null;
  }
}

export async function deleteSession() {
  (await cookies()).delete('session');
}

export async function requireAuth() {
  const adminId = await getSession();
  if (!adminId) {
    throw new Error('Unauthorized');
  }
  return adminId;
}

export async function isAuthenticated(): Promise<boolean> {
  const adminId = await getSession();
  return !!adminId;
}
