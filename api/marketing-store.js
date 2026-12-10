export class MarketingStoreError extends Error {
  constructor(code = "unavailable", reason = code) {
    super(code);
    this.code = code;
    // Internal diagnostic only; never sent to the browser.
    this.reason = reason;
  }
}
// Stay below Netlify's 10-second synchronous function limit so the visitor gets a JSON error, not a platform timeout page.
export const MARKETING_STORE_TIMEOUT_MS = 9000;
// Logs a reason code and HTTP status only: no URL, token, or customer data.
function fail(action, code, reason, status) {
  console.error(
    `[marketing] store ${action} failed: ${reason}${status ? ` (HTTP ${status})` : ""}`,
  );
  return new MarketingStoreError(code, reason);
}
export async function marketingStore(action, payload = {}) {
  const endpoint = process.env.GOOGLE_APPS_SCRIPT_URL;
  const token = process.env.GOOGLE_APPS_SCRIPT_TOKEN;
  if (!endpoint || !token)
    throw fail(
      action,
      "unavailable",
      !endpoint && !token
        ? "not_configured: URL and token missing"
        : !endpoint
          ? "not_configured: URL missing"
          : "not_configured: token missing",
    );
  let url;
  try {
    url = new URL(endpoint);
  } catch {
    throw fail(action, "unavailable", "invalid_endpoint: not a URL");
  }
  if (
    url.protocol !== "https:" ||
    url.hostname !== "script.google.com" ||
    !/^\/macros\/s\/[^/]+\/exec$/.test(url.pathname)
  )
    throw fail(
      action,
      "unavailable",
      "invalid_endpoint: expected https://script.google.com/macros/s/<id>/exec",
    );
  let response;
  try {
    response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, action: `marketing.${action}`, token }),
      signal: AbortSignal.timeout(MARKETING_STORE_TIMEOUT_MS),
    });
  } catch (error) {
    throw fail(
      action,
      "unavailable",
      error?.name === "TimeoutError" || error?.name === "AbortError"
        ? "timeout"
        : "network_error",
    );
  }
  if (!response.ok)
    throw fail(action, "unavailable", "upstream_http_error", response.status);
  let data;
  try {
    data = await response.json();
  } catch {
    // An HTML page here usually means the web app is not deployed for "Anyone" or the deployment was removed.
    throw fail(action, "unavailable", "invalid_response: not JSON");
  }
  if (data?.module !== "marketing-v1")
    throw fail(
      action,
      "module_not_deployed",
      "module_not_deployed: token rejected or Apps Script version without the marketing module",
    );
  if (!data.ok) {
    const code = data.code || "unavailable";
    if (["unavailable", "invalid_config", "unknown_action"].includes(code))
      throw fail(action, code, `apps_script_error: ${code}`);
    throw new MarketingStoreError(code);
  }
  return data;
}
