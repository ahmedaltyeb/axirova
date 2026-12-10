import {
  createHmac,
  randomBytes,
  scryptSync,
  timingSafeEqual,
  createHash,
} from "node:crypto";
const COOKIE = "axirova_marketing_admin";
const same = (a, b) => {
  const x = Buffer.from(String(a)),
    y = Buffer.from(String(b));
  return x.length === y.length && timingSafeEqual(x, y);
};
export function passwordHash(password, salt = randomBytes(16).toString("hex")) {
  return `scrypt:${salt}:${scryptSync(password, salt, 64).toString("hex")}`;
}
export function passwordMatches(password, encoded) {
  try {
    const [kind, salt, hash] = String(encoded || "").split(":");
    return (
      kind === "scrypt" &&
      salt.length >= 16 &&
      same(scryptSync(password, salt, 64).toString("hex"), hash)
    );
  } catch {
    return false;
  }
}
const sign = (value) =>
  createHmac("sha256", process.env.MARKETING_SESSION_SECRET)
    .update(value)
    .digest("base64url");
export function authConfigured() {
  return !!(
    process.env.MARKETING_ADMIN_EMAIL &&
    process.env.MARKETING_ADMIN_PASSWORD_HASH &&
    process.env.MARKETING_SESSION_SECRET?.length >= 32
  );
}
export function createAdminSession() {
  const payload = {
    email: process.env.MARKETING_ADMIN_EMAIL,
    exp: Date.now() + 8 * 60 * 60 * 1000,
    csrf: randomBytes(24).toString("base64url"),
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return {
    cookie: `${COOKIE}=${encoded}.${sign(encoded)}; HttpOnly; Secure; SameSite=Strict; Path=/api/marketing; Max-Age=28800`,
    csrf: payload.csrf,
  };
}
export function readAdminSession(request) {
  if (!authConfigured()) return null;
  try {
    const cookie = String(request.headers.get("cookie") || "")
      .split(";")
      .map((s) => s.trim())
      .find((s) => s.startsWith(`${COOKIE}=`))
      ?.slice(COOKIE.length + 1);
    if (!cookie) return null;
    const [value, signature] = cookie.split(".");
    if (!same(sign(value), signature)) return null;
    const data = JSON.parse(Buffer.from(value, "base64url").toString("utf8"));
    if (
      data.email !== process.env.MARKETING_ADMIN_EMAIL ||
      data.exp < Date.now() ||
      typeof data.csrf !== "string"
    )
      return null;
    return data;
  } catch {
    return null;
  }
}
export function csrfValid(request, session) {
  return same(request.headers.get("x-csrf-token") || "", session.csrf);
}
export const logoutCookie = `${COOKIE}=; HttpOnly; Secure; SameSite=Strict; Path=/api/marketing; Max-Age=0`;
export const ipKey = (ip, kind) =>
  createHmac("sha256", process.env.GOOGLE_APPS_SCRIPT_TOKEN || "unconfigured")
    .update(`${kind}:${ip}`)
    .digest("hex");
export const fingerprint = (data) =>
  createHash("sha256").update(JSON.stringify(data)).digest("hex");
