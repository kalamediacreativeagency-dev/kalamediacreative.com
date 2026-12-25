import crypto from "crypto";
import { cookies } from "next/headers";
import { getDb } from "./db";

export const SESSION_COOKIE_NAME = "kmc_session";
const SESSION_TTL_SHORT_MS = 1000 * 60 * 60 * 24; // 24 hours (when "Ingat saya" is unchecked)
const SESSION_TTL_REMEMBER_MS = 1000 * 60 * 60 * 24 * 30; // 30 days (when "Ingat saya" is checked)

export interface SessionUser {
  id: number;
  email: string;
  name: string;
}

export function createSession(
  userId: number,
  remember = false
): { token: string; expiresAt: number } {
  const db = getDb();
  const token = crypto.randomBytes(32).toString("hex");
  const ttl = remember ? SESSION_TTL_REMEMBER_MS : SESSION_TTL_SHORT_MS;
  const expiresAt = Date.now() + ttl;
  db.prepare("DELETE FROM sessions WHERE expires_at < ?").run(Date.now());
  db.prepare("INSERT INTO sessions (token, user_id, expires_at) VALUES (?, ?, ?)").run(
    token,
    userId,
    expiresAt
  );
  return { token, expiresAt };
}

export function deleteSession(token: string) {
  const db = getDb();
  db.prepare("DELETE FROM sessions WHERE token = ?").run(token);
}

export async function getCurrentUser(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  const db = getDb();
  const row = db
    .prepare(
      `SELECT u.id, u.email, u.name, s.expires_at
       FROM sessions s
       JOIN users u ON u.id = s.user_id
       WHERE s.token = ?`
    )
    .get(token) as (SessionUser & { expires_at: number }) | undefined;

  if (!row || row.expires_at < Date.now()) {
    if (row) deleteSession(token);
    return null;
  }
  return { id: row.id, email: row.email, name: row.name };
}

export async function requireAdmin(): Promise<SessionUser | null> {
  return getCurrentUser();
}
