import crypto from "node:crypto";

const RATE_LIMIT_STORE = new Map<string, number[]>();

export function checkRateLimit(
  key: string,
  maxRequests = 10,
  windowMs = 60_000
): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const windowStart = now - windowMs;
  const timestamps = (RATE_LIMIT_STORE.get(key) ?? []).filter(
    (ts) => ts > windowStart
  );

  if (timestamps.length >= maxRequests) {
    RATE_LIMIT_STORE.set(key, timestamps);
    return { allowed: false, remaining: 0 };
  }

  timestamps.push(now);
  RATE_LIMIT_STORE.set(key, timestamps);
  return { allowed: true, remaining: maxRequests - timestamps.length };
}

export function generateBookingRef(): string {
  return `dcg_${crypto.randomBytes(12).toString("hex")}`;
}

function getTokenSecret(): string {
  return (
    process.env.CALCOM_WEBHOOK_SECRET?.trim() ||
    process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() ||
    "dc-growth-local-dev-token-secret"
  );
}

/**
 * Creates a time-limited HMAC token scoped to a specific opaque bookingRef.
 * Allows /booking-confirmed to display appointment status without exposing lead PII.
 */
export function createConfirmationToken(
  bookingRef: string,
  ttlSeconds = 60 * 60 * 24 * 7
): string {
  const exp = Math.floor(Date.now() / 1000) + ttlSeconds;
  const payload = `${bookingRef}.${exp}`;
  const sig = crypto
    .createHmac("sha256", getTokenSecret())
    .update(payload)
    .digest("hex");
  return `${exp}.${sig}`;
}

export function verifyConfirmationToken(
  bookingRef: string,
  token: string | null | undefined
): boolean {
  if (!bookingRef || !token) return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;

  const [expStr, sig] = parts;
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || exp < Math.floor(Date.now() / 1000)) {
    return false;
  }

  const expectedSig = crypto
    .createHmac("sha256", getTokenSecret())
    .update(`${bookingRef}.${expStr}`)
    .digest("hex");

  const sigBuf = Buffer.from(sig, "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");
  if (sigBuf.length !== expectedBuf.length) return false;

  return crypto.timingSafeEqual(sigBuf, expectedBuf);
}

export function verifyCalcomSignature(
  rawBody: string,
  signatureHeader: string | null,
  secret: string
): boolean {
  if (!signatureHeader || !secret) return false;
  const expected = crypto
    .createHmac("sha256", secret)
    .update(rawBody)
    .digest("hex");

  const provided = signatureHeader.replace(/^sha256=/i, "").trim();
  const a = Buffer.from(provided, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) return false;

  return crypto.timingSafeEqual(a, b);
}
