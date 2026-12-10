import React, { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useContent } from "../../content";
import { marketingCopy } from "../../content/digitalMarketing";
import { moneyAED, DEFAULT_MARKETING_CONFIG } from "../../../shared/marketing";

export function useMarketingCopy() {
  const { lang, pick } = useContent();
  return { lang, pick, m: marketingCopy[lang] };
}
export async function marketingAPI(resource, body, csrf, params = {}) {
  const query = new URLSearchParams({ resource, ...params });
  const response = await fetch(`/api/marketing?${query}`, {
    method: body ? "POST" : "GET",
    headers: body
      ? {
          "Content-Type": "application/json",
          ...(csrf ? { "X-CSRF-Token": csrf } : {}),
        }
      : undefined,
    body: body ? JSON.stringify(body) : undefined,
    credentials: "same-origin",
  });
  // A platform error page (for example a function timeout) is HTML, not JSON.
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.error || "unavailable");
    error.status = response.status;
    throw error;
  }
  return data;
}
export function useMarketingCatalog() {
  const [state, setState] = useState({
    catalog: DEFAULT_MARKETING_CONFIG,
    loading: true,
    acceptingRequests: false,
  });
  const refresh = useCallback(async () => {
    try {
      const value = await marketingAPI("config");
      setState({ ...value, loading: false });
      return value;
    } catch {
      const value = {
        catalog: DEFAULT_MARKETING_CONFIG,
        loading: false,
        acceptingRequests: false,
      };
      setState(value);
      return value;
    }
  }, []);
  useEffect(() => {
    refresh();
  }, [refresh]);
  return { ...state, refresh };
}
export function PricingPlans({ catalog }) {
  const { m, lang, pick } = useMarketingCopy();
  const plans = catalog.plans.filter((p) => p.active);
  return (
    <>
      <div className="dm-plan-grid">
        {plans.map((plan) => (
          <article
            className={`dm-plan ${plan.recommended ? "dm-plan--featured" : ""}`}
            key={plan.id}
          >
            {plan.recommended && (
              <span className="dm-recommended">{m.recommended}</span>
            )}
            <span className="eyebrow">{pick(plan.name)}</span>
            <h3>
              <span dir="ltr">{moneyAED(plan.monthlyFils, lang)}</span>
              <small>{m.month}</small>
            </h3>
            <p className="dm-plan-limits">
              {plan.posts} {m.posts}
              <br />
              {plan.reels} {m.reels}
              <br />
              {plan.platformLimit} {m.platforms}
            </p>
            <ul>
              {plan.features.map((feature, i) => (
                <li key={i}>
                  <span aria-hidden="true">✓</span>
                  {pick(feature)}
                </li>
              ))}
            </ul>
            <Link
              className={`button ${plan.recommended ? "" : "secondary"}`}
              to={`/services/digital-marketing/quote?plan=${plan.id}`}
            >
              {m.select} <span aria-hidden="true">↗</span>
            </Link>
          </article>
        ))}
      </div>
      <p className="dm-fee-note">
        {m.vat} · {m.exclusions[0]} · {m.exclusions[4]}
      </p>
    </>
  );
}
export function PricingComparison({ catalog }) {
  const { m, lang, pick } = useMarketingCopy();
  const plans = catalog.plans.filter((p) => p.active);
  const features = [
    ...new Map(plans.flatMap((p) => p.features).map((f) => [f.en, f])).values(),
  ];
  return (
    <div
      className="dm-table-wrap"
      tabIndex="0"
      role="region"
      aria-label={m.compare}
    >
      <table className="dm-comparison">
        <caption>{m.compare}</caption>
        <thead>
          <tr>
            <th scope="col">{m.feature}</th>
            {plans.map((p) => (
              <th scope="col" key={p.id}>
                {pick(p.name)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">{m.monthly}</th>
            {plans.map((p) => (
              <td key={p.id}>{moneyAED(p.monthlyFils, lang)}</td>
            ))}
          </tr>
          {[
            ["platformLimit", m.platforms],
            ["posts", m.posts],
            ["reels", m.reels],
          ].map(([key, label]) => (
            <tr key={key}>
              <th scope="row">{label}</th>
              {plans.map((p) => (
                <td key={p.id}>{p[key]}</td>
              ))}
            </tr>
          ))}
          {features.map((feature) => (
            <tr key={feature.en}>
              <th scope="row">{pick(feature)}</th>
              {plans.map((p) => (
                <td key={p.id}>
                  <span
                    aria-label={
                      p.features.some((f) => f.en === feature.en)
                        ? m.included
                        : m.notIncluded
                    }
                  >
                    {p.features.some((f) => f.en === feature.en) ? "✓" : "—"}
                  </span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export function EstimateSummary({ estimate }) {
  const { m, lang, pick } = useMarketingCopy();
  if (!estimate) return null;
  return (
    <div className="dm-estimate">
      <span className="eyebrow">{pick(estimate.planName)}</span>
      <dl>
        <div>
          <dt>{m.base}</dt>
          <dd>{moneyAED(estimate.baseMonthlyFils, lang)}</dd>
        </div>
        {estimate.lines.map((line) => (
          <div key={line.id}>
            <dt>
              {pick(line.title)}
              {line.quantity > 1 ? ` × ${line.quantity}` : ""}
              <small>{m.billing[line.billing]}</small>
            </dt>
            <dd>
              {line.amountFils === null
                ? m.pending
                : moneyAED(line.amountFils, lang)}
            </dd>
          </div>
        ))}
        <div className="dm-estimate-total">
          <dt>{m.monthlyTotal}</dt>
          <dd>{moneyAED(estimate.monthlyFils, lang)}</dd>
        </div>
        <div>
          <dt>{m.oneTime}</dt>
          <dd>{moneyAED(estimate.oneTimeFils, lang)}</dd>
        </div>
        <div>
          <dt>{m.usage}</dt>
          <dd>{moneyAED(estimate.usageFils, lang)}</dd>
        </div>
        <div>
          <dt>{m.initialSubtotal}</dt>
          <dd>{moneyAED(estimate.initialSubtotalFils, lang)}</dd>
        </div>
        <div className="dm-ad-budget">
          <dt>{m.adSeparate}</dt>
          <dd>{moneyAED(estimate.adBudgetFils, lang)}</dd>
        </div>
      </dl>
      <p>{m.vat}</p>
      {estimate.pendingAddons.length > 0 && (
        <p className="dm-alert">{m.pendingNote}</p>
      )}
      <p className="dm-estimate-disclaimer">{m.nonbinding}</p>
    </div>
  );
}
export function marketingError(error, m) {
  if (error.status === 429) return m.rate;
  if (error.status === 401)
    return error.message === "invalid_credentials"
      ? m.invalidCredentials
      : m.sessionExpired;
  if (error.status === 409) return m.conflict;
  if (error.message === "admin_not_configured") return m.adminNotReady;
  if (error.message === "invalid_request") return m.invalid;
  return m.error;
}
