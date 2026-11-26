export interface JwtPayload {
  name: string;
  admin: boolean;
  exp: number;
}

const encode = (obj: object) =>
  btoa(JSON.stringify(obj)).replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_');

/** Unsigned token, only for the fake backend; a real server signs it. */
export function createToken(payload: JwtPayload): string {
  return `${encode({ alg: 'HS256', typ: 'JWT' })}.${encode(payload)}.fake-signature`;
}

export function decodeToken(token: string): JwtPayload | null {
  try {
    const part = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(atob(part)) as JwtPayload;
  } catch {
    return null;
  }
}

export function isExpired(payload: JwtPayload, now = Date.now()): boolean {
  return payload.exp * 1000 <= now;
}
