// Signed unsubscribe links: /api/unsubscribe?id=<contact id>&t=<HMAC>. The contact id is a random
// UUID, so no personal data goes in the URL. Secret: EMAIL_LINK_SECRET (only in Vercel).

import { createHmac, timingSafeEqual } from "node:crypto";

const SITE = "https://www.mazzmkt.com";

function sign(id: string, secret: string) {
  return createHmac("sha256", secret).update(`unsubscribe|${id}`).digest("base64url").slice(0, 32);
}

/** null when the secret is missing: callers must then not send commercial emails */
export function unsubscribeUrl(id: string): string | null {
  const secret = process.env.EMAIL_LINK_SECRET;
  if (!secret) return null;
  return `${SITE}/api/unsubscribe?id=${encodeURIComponent(id)}&t=${sign(id, secret)}`;
}

export function validUnsubscribeToken(id: string, token: string) {
  const secret = process.env.EMAIL_LINK_SECRET;
  if (!secret || !id || !token) return false;
  const expected = Buffer.from(sign(id, secret));
  const given = Buffer.from(token);
  return expected.length === given.length && timingSafeEqual(expected, given);
}
