export class MarketingStoreError extends Error {
  constructor(code = "unavailable") {
    super(code);
    this.code = code;
  }
}
export async function marketingStore(action, payload = {}) {
  const endpoint = process.env.GOOGLE_APPS_SCRIPT_URL;
  const token = process.env.GOOGLE_APPS_SCRIPT_TOKEN;
  if (!endpoint || !token) throw new MarketingStoreError();
  const url = new URL(endpoint);
  if (
    url.protocol !== "https:" ||
    url.hostname !== "script.google.com" ||
    !/^\/macros\/s\/[^/]+\/exec$/.test(url.pathname)
  )
    throw new MarketingStoreError();
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...payload, action: `marketing.${action}`, token }),
    signal: AbortSignal.timeout(25000),
  });
  if (!response.ok) throw new MarketingStoreError();
  const data = await response.json();
  if (data.module !== "marketing-v1")
    throw new MarketingStoreError("module_not_deployed");
  if (!data.ok) throw new MarketingStoreError(data.code || "unavailable");
  return data;
}
