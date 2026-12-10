import React, { useCallback, useEffect, useState } from "react";
import SEO from "../components/SEO";
import {
  STATUSES,
  PLAN_IDS,
  EMIRATES,
  OBJECTIVES,
  moneyAED,
  moneyToFils,
} from "../../shared/marketing";
import {
  EstimateSummary,
  marketingAPI,
  marketingError,
  useMarketingCopy,
} from "../components/digital-marketing/MarketingComponents";
import MarketingCatalogEditor from "../components/digital-marketing/MarketingCatalogEditor";

function initialOfficial(record) {
  const date =
    record.official?.expiresAt?.slice(0, 10) ||
    new Date(Date.now() + (record.estimate.validityDays || 14) * 86400000)
      .toISOString()
      .slice(0, 10);
  return {
    base: String(
      (record.official?.baseMonthlyFils ?? record.estimate.baseMonthlyFils) /
        100,
    ),
    lines: record.estimate.lines.map((l) => ({
      id: l.id,
      value:
        record.official?.lines.find((o) => o.id === l.id)?.unitFils ===
        undefined
          ? l.unitFils === null
            ? ""
            : String(l.unitFils / 100)
          : String(
              record.official.lines.find((o) => o.id === l.id).unitFils / 100,
            ),
    })),
    expiry: date,
    vatApplicable: record.official?.vatApplicable || false,
    vatRate: String((record.official?.vatRateBps || 0) / 100),
    terms: structuredClone(record.official?.terms || record.estimate.terms),
  };
}
export default function MarketingAdmin() {
  const { m, lang, pick } = useMarketingCopy();
  const [auth, setAuth] = useState(null);
  const [tab, setTab] = useState("requests");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [filter, setFilter] = useState({ status: "", plan: "", page: 1 });
  const [listing, setListing] = useState({
    records: [],
    total: 0,
    page: 1,
    pageSize: 25,
  });
  const [record, setRecord] = useState(null);
  const [draft, setDraft] = useState(null);
  const [official, setOfficial] = useState(null);
  const [config, setConfig] = useState(null);
  useEffect(() => {
    marketingAPI("session")
      .then(setAuth)
      .catch(() => setAuth({ authenticated: false }));
  }, []);
  const failure = useCallback(
    (err) => {
      setError(marketingError(err, m));
      if (err.status === 401) {
        setAuth({ authenticated: false });
        setRecord(null);
        setListing({ records: [], total: 0, page: 1, pageSize: 25 });
        setConfig(null);
      }
    },
    [m],
  );
  const load = useCallback(async () => {
    setBusy(true);
    setError("");
    try {
      if (tab === "requests")
        setListing(await marketingAPI("requests", null, null, filter));
      else setConfig((await marketingAPI("admin-config")).config);
    } catch (err) {
      failure(err);
    } finally {
      setBusy(false);
    }
  }, [tab, filter, failure]);
  useEffect(() => {
    if (auth?.authenticated) load();
  }, [auth?.authenticated, load]);
  function selectRecord(value) {
    setRecord(value);
    setDraft({
      status: value.effectiveStatus || value.status,
      internalNotes: value.internalNotes,
    });
    setOfficial(initialOfficial(value));
  }
  async function open(id) {
    setBusy(true);
    setMessage("");
    setError("");
    try {
      selectRecord((await marketingAPI("request", null, null, { id })).record);
    } catch (err) {
      failure(err);
    } finally {
      setBusy(false);
    }
  }
  async function mutate(action, extra = {}) {
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const result = await marketingAPI(
        "admin",
        { action, id: record.id, expectedVersion: record.version, ...extra },
        auth.csrf,
      );
      selectRecord(result.record);
      setMessage(
        action === "finalize"
          ? m.finalized
          : action === "retry-notifications"
            ? m.notificationRetryResult
            : m.saved,
      );
      await load();
    } catch (err) {
      failure(err);
    } finally {
      setBusy(false);
    }
  }
  async function download(resource) {
    setBusy(true);
    setError("");
    try {
      const query = new URLSearchParams({
        resource,
        ...(resource === "pdf" ? { id: record.id } : filter),
      });
      const response = await fetch(`/api/marketing?${query}`, {
        credentials: "same-origin",
      });
      if (!response.ok) {
        const data = await response.json();
        const err = new Error(data.error);
        err.status = response.status;
        throw err;
      }
      const blob = await response.blob();
      const href = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = href;
      a.download =
        resource === "pdf"
          ? `${record.official.number}.pdf`
          : "axirova-marketing-quotes.csv";
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(href), 1000);
    } catch (err) {
      failure(err);
    } finally {
      setBusy(false);
    }
  }
  const login = async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setError("");
    try {
      setAuth(
        await marketingAPI("session", {
          action: "login",
          email: form.get("email"),
          password: form.get("password"),
        }),
      );
      event.target.reset();
    } catch (err) {
      failure(err);
    } finally {
      setBusy(false);
    }
  };
  const logout = async () => {
    setBusy(true);
    try {
      await marketingAPI("session", { action: "logout" }, auth.csrf);
      setAuth({ authenticated: false });
      setRecord(null);
      setListing({ records: [], total: 0, page: 1, pageSize: 25 });
      setConfig(null);
    } catch (err) {
      failure(err);
    } finally {
      setBusy(false);
    }
  };
  const statusLabel = (status) =>
    m.statuses[STATUSES.indexOf(status)] || status;
  return (
    <div className="dm-department dm-admin">
      <SEO title={m.admin} description={m.adminIntro} noindex />
      <div className="page-intro shell">
        <span className="eyebrow">AXIROVA / {m.department}</span>
        <h1>{m.admin}</h1>
        <p>{m.adminIntro}</p>
      </div>
      <section className="section shell">
        {error && (
          <p className="dm-error" role="alert">
            {error}
          </p>
        )}
        {message && (
          <p className="dm-alert" role="status">
            {message}
          </p>
        )}
        {!auth?.authenticated ? (
          <form className="dm-login" onSubmit={login}>
            <h2>{m.signIn}</h2>
            <label>
              {m.email}
              <input
                name="email"
                type="email"
                autoComplete="username"
                required
                maxLength={254}
              />
            </label>
            <label>
              {m.password}
              <input
                name="password"
                type="password"
                autoComplete="current-password"
                required
                maxLength={200}
              />
            </label>
            <button className="button" disabled={busy || !auth}>
              {m.signIn}
            </button>
          </form>
        ) : (
          <>
            <div className="dm-admin-toolbar">
              <div className="button-row">
                <button
                  type="button"
                  className={`button ${tab === "requests" ? "" : "secondary"}`}
                  onClick={() => setTab("requests")}
                >
                  {m.requests}
                </button>
                <button
                  type="button"
                  className={`button ${tab === "catalog" ? "" : "secondary"}`}
                  onClick={() => setTab("catalog")}
                >
                  {m.catalog}
                </button>
              </div>
              <button className="text-link" disabled={busy} onClick={logout}>
                {m.signOut}
              </button>
            </div>
            {tab === "catalog" && config && (
              <MarketingCatalogEditor
                key={config.revision}
                initial={config}
                busy={busy}
                onSave={async (value) => {
                  setBusy(true);
                  setError("");
                  try {
                    const result = await marketingAPI(
                      "admin",
                      { action: "save-config", config: value },
                      auth.csrf,
                    );
                    setConfig(result.config);
                    setMessage(m.saved);
                  } catch (err) {
                    failure(err);
                  } finally {
                    setBusy(false);
                  }
                }}
              />
            )}
            {tab === "requests" && (
              <>
                <div className="dm-admin-filters">
                  <label>
                    {m.status}
                    <select
                      value={filter.status}
                      disabled={busy}
                      onChange={(e) =>
                        setFilter({
                          ...filter,
                          status: e.target.value,
                          page: 1,
                        })
                      }
                    >
                      <option value="">{m.all}</option>
                      {STATUSES.map((value, i) => (
                        <option key={value} value={value}>
                          {m.statuses[i]}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    {m.plan}
                    <select
                      value={filter.plan}
                      disabled={busy}
                      onChange={(e) =>
                        setFilter({ ...filter, plan: e.target.value, page: 1 })
                      }
                    >
                      <option value="">{m.all}</option>
                      {PLAN_IDS.map((value) => (
                        <option key={value} value={value}>
                          {value.toUpperCase()}
                        </option>
                      ))}
                    </select>
                  </label>
                  <button
                    className="button secondary"
                    disabled={busy}
                    onClick={load}
                  >
                    {m.refresh}
                  </button>
                  <button
                    className="button secondary"
                    disabled={busy}
                    onClick={() => download("export")}
                  >
                    {m.export}
                  </button>
                </div>
                <div className="dm-table-wrap">
                  <table className="dm-admin-table">
                    <thead>
                      <tr>
                        {[
                          m.reference,
                          m.company,
                          m.plan,
                          m.status,
                          m.monthly,
                          m.created,
                          m.open,
                        ].map((label) => (
                          <th key={label} scope="col">
                            {label}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {listing.records.map((r) => (
                        <tr key={r.id}>
                          <td dir="ltr">{r.reference}</td>
                          <td>{r.company}</td>
                          <td>{r.planId.toUpperCase()}</td>
                          <td>{statusLabel(r.effectiveStatus)}</td>
                          <td>{moneyAED(r.monthlyFils, lang)}</td>
                          <td>
                            {new Date(r.createdAt).toLocaleDateString(
                              lang === "ar" ? "ar-AE" : "en-AE",
                            )}
                          </td>
                          <td>
                            <button
                              className="text-link"
                              disabled={busy}
                              onClick={() => open(r.id)}
                            >
                              {m.open} ↗
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {!listing.records.length && <p>{m.empty}</p>}
                <div className="dm-pagination">
                  <button
                    className="button secondary"
                    disabled={busy || filter.page <= 1}
                    onClick={() =>
                      setFilter({ ...filter, page: filter.page - 1 })
                    }
                  >
                    {m.previous}
                  </button>
                  <span>
                    {listing.page} /{" "}
                    {Math.max(1, Math.ceil(listing.total / listing.pageSize))}
                  </span>
                  <button
                    className="button secondary"
                    disabled={
                      busy || filter.page * listing.pageSize >= listing.total
                    }
                    onClick={() =>
                      setFilter({ ...filter, page: filter.page + 1 })
                    }
                  >
                    {m.next}
                  </button>
                </div>
                {record && (
                  <article className="dm-admin-record">
                    <div className="dm-admin-toolbar">
                      <h2 dir="ltr">{record.reference}</h2>
                      <button
                        className="text-link"
                        disabled={busy}
                        onClick={() => open(record.id)}
                      >
                        {m.refresh}
                      </button>
                    </div>
                    <h3>{m.details}</h3>
                    <dl className="dm-detail-grid">
                      {[
                        "company",
                        "contact",
                        "email",
                        "phone",
                        "emirate",
                        "industry",
                        "audience",
                      ].map((key) => (
                        <div key={key}>
                          <dt>{m[key]}</dt>
                          <dd dir="auto">
                            {key === "emirate"
                              ? m.emirates[
                                  EMIRATES.indexOf(record.request[key])
                                ]
                              : record.request[key]}
                          </dd>
                        </div>
                      ))}
                      {Object.entries(record.request.presence).map(
                        ([key, value]) => (
                          <div key={key}>
                            <dt>{m[key]}</dt>
                            <dd dir="auto">
                              {key === "adAccounts"
                                ? m.accountOptions[value]
                                : value || "—"}
                            </dd>
                          </div>
                        ),
                      )}
                    </dl>
                    <p>
                      {m.platforms}: {record.request.platforms.join(", ")}
                    </p>
                    <p>
                      {m.objectives}:{" "}
                      {record.request.objectives
                        .map(
                          (value) =>
                            m.objectiveOptions[OBJECTIVES.indexOf(value)],
                        )
                        .join(" · ")}
                    </p>
                    <p>
                      {m.languages}:{" "}
                      {record.request.languages
                        .map((value) => m.languageOptions[value])
                        .join(" · ")}
                    </p>
                    <EstimateSummary estimate={record.estimate} />
                    <div className="dm-admin-notifications">
                      <p>
                        {m.notifications}:{" "}
                        {record.notifications.owner &&
                        record.notifications.customer
                          ? m.complete
                          : m.pendingDelivery}{" "}
                        <small>
                          AXIROVA: {record.notifications.owner ? "✓" : "—"} ·{" "}
                          {m.contact}:{" "}
                          {record.notifications.customer ? "✓" : "—"}
                        </small>
                      </p>
                      <button
                        className="button secondary"
                        disabled={
                          busy ||
                          (record.notifications.owner &&
                            record.notifications.customer)
                        }
                        onClick={() => mutate("retry-notifications")}
                      >
                        {m.retryNotifications}
                      </button>
                    </div>
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        mutate("update-request", { update: draft });
                      }}
                    >
                      <div className="field">
                        <label>
                          {m.status}
                          <select
                            value={draft.status}
                            onChange={(e) =>
                              setDraft({ ...draft, status: e.target.value })
                            }
                          >
                            {STATUSES.map((value, i) => (
                              <option key={value} value={value}>
                                {m.statuses[i]}
                              </option>
                            ))}
                          </select>
                        </label>
                      </div>
                      <div className="field">
                        <label>
                          {m.internalNotes}
                          <textarea
                            maxLength={3000}
                            rows={5}
                            value={draft.internalNotes}
                            onChange={(e) =>
                              setDraft({
                                ...draft,
                                internalNotes: e.target.value,
                              })
                            }
                          />
                        </label>
                        <small>{m.internalOnly}</small>
                      </div>
                      <button className="button" disabled={busy}>
                        {m.save}
                      </button>
                    </form>
                    <details className="dm-finalize">
                      <summary>{m.finalize}</summary>
                      <p>{m.finalizeHelp}</p>
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          try {
                            const quotation = {
                              baseMonthlyFils: moneyToFils(official.base),
                              lines: official.lines.map((line) => ({
                                id: line.id,
                                unitFils: moneyToFils(line.value),
                              })),
                              vatApplicable: official.vatApplicable,
                              vatRateBps: moneyToFils(official.vatRate),
                              expiresAt: new Date(
                                official.expiry + "T23:59:59+04:00",
                              ).toISOString(),
                              terms: official.terms,
                            };
                            mutate("finalize", { quotation });
                          } catch {
                            setError(m.invalid);
                          }
                        }}
                      >
                        <div className="form-grid">
                          <label>
                            {m.base}
                            <input
                              type="number"
                              required
                              min="0"
                              max="1000000"
                              step="0.01"
                              value={official.base}
                              onChange={(e) =>
                                setOfficial({
                                  ...official,
                                  base: e.target.value,
                                })
                              }
                            />
                          </label>
                          {record.estimate.lines.map((line) => (
                            <label key={line.id}>
                              {pick(line.title)} · {m.unitPrice} (
                              {m.billing[line.billing]}) × {line.quantity}
                              <input
                                type="number"
                                required
                                min="0"
                                max="1000000"
                                step="0.01"
                                value={
                                  official.lines.find((l) => l.id === line.id)
                                    .value
                                }
                                onChange={(e) =>
                                  setOfficial({
                                    ...official,
                                    lines: official.lines.map((l) =>
                                      l.id === line.id
                                        ? { ...l, value: e.target.value }
                                        : l,
                                    ),
                                  })
                                }
                              />
                            </label>
                          ))}
                          <label>
                            {m.expiry}
                            <input
                              type="date"
                              required
                              min={new Date().toISOString().slice(0, 10)}
                              value={official.expiry}
                              onChange={(e) =>
                                setOfficial({
                                  ...official,
                                  expiry: e.target.value,
                                })
                              }
                            />
                          </label>
                          <label>
                            {m.vatRate}
                            <input
                              type="number"
                              min="0"
                              max="100"
                              step="0.01"
                              required
                              value={official.vatRate}
                              disabled={!official.vatApplicable}
                              onChange={(e) =>
                                setOfficial({
                                  ...official,
                                  vatRate: e.target.value,
                                })
                              }
                            />
                          </label>
                        </div>
                        <label className="dm-consent">
                          <input
                            type="checkbox"
                            checked={official.vatApplicable}
                            onChange={(e) =>
                              setOfficial({
                                ...official,
                                vatApplicable: e.target.checked,
                              })
                            }
                          />
                          {m.vatApplicable}
                        </label>
                        <div className="form-grid">
                          {["en", "ar"].map((value) => (
                            <label key={value}>
                              {value === "en" ? m.termsEn : m.termsAr}
                              <textarea
                                dir={value === "ar" ? "rtl" : "ltr"}
                                required
                                minLength={10}
                                maxLength={3000}
                                rows={6}
                                value={official.terms[value]}
                                onChange={(e) =>
                                  setOfficial({
                                    ...official,
                                    terms: {
                                      ...official.terms,
                                      [value]: e.target.value,
                                    },
                                  })
                                }
                              />
                            </label>
                          ))}
                        </div>
                        <p>{m.draftNotice}</p>
                        <button className="button" disabled={busy}>
                          {m.finalizeButton}
                        </button>
                      </form>
                    </details>
                    <div className="dm-official-document">
                      <h3>{m.official}</h3>
                      {record.official ? (
                        <>
                          <p dir="ltr">{record.official.number}</p>
                          <p>
                            {m.expiry}:{" "}
                            {new Date(
                              record.official.expiresAt,
                            ).toLocaleDateString(
                              lang === "ar" ? "ar-AE" : "en-AE",
                              { timeZone: "Asia/Dubai" },
                            )}
                          </p>
                          <p>
                            {m.total}:{" "}
                            {moneyAED(record.official.totalFils, lang)}
                          </p>
                          <button
                            className="button secondary"
                            disabled={busy}
                            onClick={() => download("pdf")}
                          >
                            {m.downloadPDF} ↓
                          </button>
                        </>
                      ) : (
                        <p>{m.noDocument}</p>
                      )}
                    </div>
                    <details>
                      <summary>{m.history}</summary>
                      <ul>
                        {record.history.map((event, i) => (
                          <li key={i}>
                            {new Date(event.at).toLocaleString()} ·{" "}
                            {event.action} · {statusLabel(event.status)}
                          </li>
                        ))}
                      </ul>
                    </details>
                  </article>
                )}
              </>
            )}
          </>
        )}
      </section>
    </div>
  );
}
