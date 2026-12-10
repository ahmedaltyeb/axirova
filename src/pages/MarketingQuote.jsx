import React, { useEffect, useId, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import SEO from "../components/SEO";
import {
  EstimateSummary,
  marketingAPI,
  marketingError,
  useMarketingCatalog,
  useMarketingCopy,
} from "../components/digital-marketing/MarketingComponents";
import {
  EMIRATES,
  PLATFORMS,
  OBJECTIVES,
  PLAN_IDS,
  estimateMarketing,
  moneyAED,
  moneyToFils,
  marketingRequestSchema,
} from "../../shared/marketing";

export const emptyMarketingRequest = () => ({
  company: "",
  contact: "",
  email: "",
  phone: "",
  emirate: "",
  industry: "",
  presence: {
    website: "",
    instagram: "",
    facebook: "",
    tiktok: "",
    adAccounts: "none",
  },
  planId: "launch",
  platforms: ["facebook", "instagram"],
  objectives: [],
  audience: "",
  languages: ["en"],
  adBudget: "0",
  addons: [],
  consent: false,
  website: "",
});
export default function MarketingQuote() {
  const { m, lang, pick } = useMarketingCopy();
  const { catalog, loading, acceptingRequests, refresh } =
    useMarketingCatalog();
  const [params] = useSearchParams();
  const id = useId();
  const form = useRef(null);
  const heading = useRef(null);
  const submission = useRef(null);
  const [data, setData] = useState(() => ({
    ...emptyMarketingRequest(),
    planId: PLAN_IDS.includes(params.get("plan"))
      ? params.get("plan")
      : "launch",
  }));
  const [step, setStep] = useState(0);
  const [visited, setVisited] = useState(0);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(null);
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
  }, [step]);
  function update(key, value) {
    setData((previous) => ({
      ...previous,
      [key]: value,
      consent: key === "consent" ? value : false,
    }));
    setError("");
  }
  function presence(key, value) {
    setData((previous) => ({
      ...previous,
      presence: { ...previous.presence, [key]: value },
      consent: false,
    }));
  }
  function toggle(key, value) {
    update(
      key,
      data[key].includes(value)
        ? data[key].filter((item) => item !== value)
        : [...data[key], value],
    );
  }
  const plan = catalog.plans.find((p) => p.id === data.planId);
  let estimate = null;
  try {
    estimate = estimateMarketing(
      { ...data, adBudgetFils: moneyToFils(data.adBudget) },
      catalog,
    );
  } catch {
    /* Selections are validated before advancing and submitting. */
  }
  function go(next) {
    setStep(next);
    setVisited(Math.max(visited, next));
    setError("");
  }
  function next() {
    if (!form.current.reportValidity()) {
      setError(m.invalid);
      return;
    }
    if (
      step === 2 &&
      (!data.objectives.length ||
        !data.languages.length ||
        !data.platforms.length)
    ) {
      setError(m.invalid);
      return;
    }
    if (step === 2 && data.platforms.length > plan.platformLimit) {
      setError(m.tooManyPlatforms);
      return;
    }
    if ((step === 2 || step === 3) && !estimate) {
      setError(m.invalid);
      return;
    }
    go(step + 1);
  }
  async function submit(event) {
    event.preventDefault();
    if (step < 4) {
      next();
      return;
    }
    if (!acceptingRequests || loading || busy) return;
    const candidate = {
      ...data,
      lang,
      configRevision: catalog.revision,
      adBudgetFils: 0,
      submissionId: "00000000-0000-4000-8000-000000000000",
    };
    try {
      candidate.adBudgetFils = moneyToFils(data.adBudget);
    } catch {
      setError(m.invalid);
      return;
    }
    const parsed = marketingRequestSchema.safeParse(candidate);
    if (!parsed.success || !estimate) {
      setError(m.invalid);
      return;
    }
    const key = JSON.stringify({ ...parsed.data, submissionId: undefined });
    if (submission.current?.key !== key)
      submission.current = { key, id: crypto.randomUUID() };
    setBusy(true);
    setError("");
    try {
      const saved = await marketingAPI("request", {
        action: "submit",
        request: { ...parsed.data, submissionId: submission.current.id },
      });
      setResult(saved);
    } catch (err) {
      if (err.message === "config_changed") {
        await refresh();
        setData((previous) => ({ ...previous, consent: false }));
        setError(m.pricingChanged);
      } else setError(marketingError(err, m));
    } finally {
      setBusy(false);
    }
  }
  const field = (name, type = "text", options = {}) => (
    <div className="field" key={name}>
      <label htmlFor={id + name}>
        {m[name]} {options.required ? "*" : `(${m.optional})`}
      </label>
      <input
        id={id + name}
        name={name}
        type={type}
        value={data[name]}
        onChange={(e) => update(name, e.target.value)}
        required={options.required}
        minLength={options.minLength}
        maxLength={options.maxLength || 150}
        autoComplete={options.autoComplete}
        pattern={options.pattern}
      />
    </div>
  );
  const chooseAddon = (group, value) => {
    const remaining = data.addons.filter(
      (a) => catalog.addons.find((item) => item.id === a.id)?.group !== group,
    );
    update(
      "addons",
      value ? [...remaining, { id: value, quantity: 1 }] : remaining,
    );
  };
  const groups = [
    ...new Set(catalog.addons.filter((a) => a.active).map((a) => a.group)),
  ];
  return (
    <div className="dm-department">
      <SEO title={m.quote} description={m.wizardIntro} />
      <div className="page-intro shell">
        <span className="eyebrow">AXIROVA / {m.department}</span>
        <h1>{m.wizardTitle}</h1>
        <p>{m.wizardIntro}</p>
      </div>
      {result ? (
        <section className="section shell dm-success" role="status">
          <span className="dm-success-icon" aria-hidden="true">
            ✓
          </span>
          <h2>{m.success}</h2>
          <p>
            {m.reference}: <strong dir="ltr">{result.reference}</strong>
          </p>
          <p>
            {result.notificationsComplete
              ? m.confirmation
              : m.notificationPending}
          </p>
          <EstimateSummary estimate={result.estimate} />
          <button
            className="button"
            onClick={() => {
              setData(emptyMarketingRequest());
              setResult(null);
              setStep(0);
              setVisited(0);
              submission.current = null;
            }}
          >
            {m.newRequest}
          </button>
        </section>
      ) : (
        <section className="shell section dm-wizard-layout">
          <div className="dm-wizard">
            <nav className="dm-steps" aria-label={m.quote}>
              <ol>
                {m.steps.map((label, i) => (
                  <li key={label}>
                    <button
                      type="button"
                      disabled={i > visited || busy}
                      aria-current={i === step ? "step" : undefined}
                      onClick={() => go(i)}
                    >
                      <span>{i + 1}</span>
                      {label}
                    </button>
                  </li>
                ))}
              </ol>
            </nav>
            <form
              ref={form}
              onSubmit={submit}
              noValidate={step === 4}
              aria-busy={busy}
            >
              <div className="dm-step-heading">
                <span className="eyebrow">0{step + 1} / 05</span>
                <h2 ref={heading} tabIndex={-1}>
                  {m.steps[step]}
                </h2>
                <p>{m.stepHelp[step]}</p>
              </div>
              {step === 0 && (
                <div className="form-grid">
                  {field("company", "text", {
                    required: true,
                    minLength: 2,
                    autoComplete: "organization",
                  })}
                  {field("contact", "text", {
                    required: true,
                    minLength: 2,
                    maxLength: 100,
                    autoComplete: "name",
                  })}
                  {field("email", "email", {
                    required: true,
                    maxLength: 254,
                    autoComplete: "email",
                  })}
                  {field("phone", "tel", {
                    required: true,
                    maxLength: 30,
                    minLength: 7,
                    autoComplete: "tel",
                  })}
                  <div className="field">
                    <label htmlFor={id + "emirate"}>{m.emirate} *</label>
                    <select
                      id={id + "emirate"}
                      value={data.emirate}
                      required
                      onChange={(e) => update("emirate", e.target.value)}
                    >
                      <option value="">{m.choose}</option>
                      {EMIRATES.map((value, i) => (
                        <option key={value} value={value}>
                          {m.emirates[i]}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor={id + "industry"}>{m.industry} *</label>
                    <select
                      id={id + "industry"}
                      value={data.industry}
                      required
                      onChange={(e) => update("industry", e.target.value)}
                    >
                      <option value="">{m.choose}</option>
                      {m.industriesOptions.map((value, i) => (
                        <option key={i} value={marketingIndustry(i)}>
                          {value}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}
              {step === 1 && (
                <div className="form-grid">
                  {["website", "instagram", "facebook", "tiktok"].map((key) => (
                    <div className="field" key={key}>
                      <label htmlFor={id + key}>
                        {m[key]} ({m.optional})
                      </label>
                      <input
                        id={id + key}
                        type="url"
                        pattern="https?://.+"
                        maxLength={500}
                        placeholder="https://"
                        dir="ltr"
                        value={data.presence[key]}
                        onChange={(e) => presence(key, e.target.value)}
                      />
                    </div>
                  ))}
                  <div className="field">
                    <label htmlFor={id + "adAccounts"}>{m.adAccounts}</label>
                    <select
                      id={id + "adAccounts"}
                      value={data.presence.adAccounts}
                      onChange={(e) => presence("adAccounts", e.target.value)}
                    >
                      {Object.entries(m.accountOptions).map(([key, label]) => (
                        <option key={key} value={key}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}
              {step === 2 && (
                <>
                  <div className="field">
                    <label htmlFor={id + "plan"}>{m.plan} *</label>
                    <select
                      id={id + "plan"}
                      value={data.planId}
                      onChange={(e) => update("planId", e.target.value)}
                    >
                      {catalog.plans
                        .filter((p) => p.active)
                        .map((p) => (
                          <option key={p.id} value={p.id}>
                            {pick(p.name)} — {moneyAED(p.monthlyFils, lang)}{" "}
                            {m.month}
                          </option>
                        ))}
                    </select>
                  </div>
                  <fieldset className="dm-options">
                    <legend>
                      {m.platforms} *{" "}
                      <small>
                        {m.platformLimit} {plan?.platformLimit}
                      </small>
                    </legend>
                    {PLATFORMS.map((value, i) => (
                      <label key={value}>
                        <input
                          type="checkbox"
                          checked={data.platforms.includes(value)}
                          onChange={() => toggle("platforms", value)}
                        />
                        {m.platformOptions[i]}
                      </label>
                    ))}
                  </fieldset>
                  <fieldset className="dm-options">
                    <legend>{m.objectives} *</legend>
                    {OBJECTIVES.map((value, i) => (
                      <label key={value}>
                        <input
                          type="checkbox"
                          checked={data.objectives.includes(value)}
                          onChange={() => toggle("objectives", value)}
                        />
                        {m.objectiveOptions[i]}
                      </label>
                    ))}
                  </fieldset>
                  <div className="field">
                    <label htmlFor={id + "audience"}>{m.audience} *</label>
                    <textarea
                      id={id + "audience"}
                      required
                      minLength={5}
                      maxLength={1500}
                      rows={4}
                      value={data.audience}
                      onChange={(e) => update("audience", e.target.value)}
                    />
                  </div>
                  <fieldset className="dm-options">
                    <legend>{m.languages} *</legend>
                    {["en", "ar"].map((value) => (
                      <label key={value}>
                        <input
                          type="checkbox"
                          checked={data.languages.includes(value)}
                          onChange={() => toggle("languages", value)}
                        />
                        {m.languageOptions[value]}
                      </label>
                    ))}
                  </fieldset>
                  <div className="field">
                    <label htmlFor={id + "adBudget"}>{m.adBudget} *</label>
                    <input
                      id={id + "adBudget"}
                      type="number"
                      required
                      min="0"
                      max="1000000"
                      step="0.01"
                      value={data.adBudget}
                      onChange={(e) => update("adBudget", e.target.value)}
                    />
                    <small>{m.adSeparate}</small>
                  </div>
                </>
              )}
              {step === 3 && (
                <>
                  <p className="dm-alert">{m.addonNote}</p>
                  <div className="dm-addon-grid">
                    {groups.map((group) => {
                      const options = catalog.addons.filter(
                        (a) => a.active && a.group === group,
                      );
                      const chosen = data.addons.find((a) =>
                        options.some((o) => o.id === a.id),
                      );
                      const addon = options.find((a) => a.id === chosen?.id);
                      return (
                        <div className="dm-addon" key={group}>
                          <label htmlFor={id + group}>
                            {m.groups[group] || group}
                          </label>
                          <select
                            id={id + group}
                            value={chosen?.id || ""}
                            onChange={(e) => chooseAddon(group, e.target.value)}
                          >
                            <option value="">{m.none}</option>
                            {options.map((a) => (
                              <option key={a.id} value={a.id}>
                                {pick(a.title)} —{" "}
                                {a.priceFils === null
                                  ? m.pending
                                  : moneyAED(a.priceFils, lang)}{" "}
                                / {m.billing[a.billing]}
                              </option>
                            ))}
                          </select>
                          {addon && (
                            <>
                              <p>{pick(addon.scope)}</p>
                              {["per-batch", "per-video"].includes(
                                addon.billing,
                              ) && (
                                <div className="field">
                                  <label htmlFor={id + group + "quantity"}>
                                    {m.quantity}
                                  </label>
                                  <input
                                    id={id + group + "quantity"}
                                    type="number"
                                    min="1"
                                    max="100"
                                    step="1"
                                    required
                                    value={chosen.quantity}
                                    onChange={(e) =>
                                      update(
                                        "addons",
                                        data.addons.map((a) =>
                                          a.id === chosen.id
                                            ? {
                                                ...a,
                                                quantity: Number(
                                                  e.target.value,
                                                ),
                                              }
                                            : a,
                                        ),
                                      )
                                    }
                                  />
                                </div>
                              )}
                            </>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </>
              )}
              {step === 4 && (
                <>
                  <div className="dm-review">
                    <div>
                      <h3>
                        {m.steps[0]}{" "}
                        <button type="button" onClick={() => go(0)}>
                          {m.edit}
                        </button>
                      </h3>
                      <dl>
                        {[
                          "company",
                          "contact",
                          "email",
                          "phone",
                          "emirate",
                          "industry",
                        ].map((key) => (
                          <div key={key}>
                            <dt>{m[key]}</dt>
                            <dd dir="auto">
                              {key === "emirate"
                                ? m.emirates[EMIRATES.indexOf(data[key])]
                                : data[key]}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                    <div>
                      <h3>
                        {m.steps[1]}{" "}
                        <button type="button" onClick={() => go(1)}>
                          {m.edit}
                        </button>
                      </h3>
                      <dl>
                        {Object.entries(data.presence).map(([key, value]) => (
                          <div key={key}>
                            <dt>{m[key]}</dt>
                            <dd dir="auto">
                              {key === "adAccounts"
                                ? m.accountOptions[value]
                                : value || "—"}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                    <div>
                      <h3>
                        {m.steps[2]}{" "}
                        <button type="button" onClick={() => go(2)}>
                          {m.edit}
                        </button>
                      </h3>
                      <p>{data.platforms.join(", ")}</p>
                      <p>
                        {data.objectives
                          .map(
                            (value) =>
                              m.objectiveOptions[OBJECTIVES.indexOf(value)],
                          )
                          .join(" · ")}
                      </p>
                      <p>{data.audience}</p>
                      <p>
                        {data.languages
                          .map((value) => m.languageOptions[value])
                          .join(" · ")}
                      </p>
                    </div>
                    <div>
                      <h3>
                        {m.extras}{" "}
                        <button type="button" onClick={() => go(3)}>
                          {m.edit}
                        </button>
                      </h3>
                      <EstimateSummary estimate={estimate} />
                    </div>
                  </div>
                  <h3>{m.terms}</h3>
                  <div className="dm-terms">{pick(catalog.terms)}</div>
                  <label className="dm-consent">
                    <input
                      type="checkbox"
                      checked={data.consent}
                      onChange={(e) => update("consent", e.target.checked)}
                    />
                    <span>
                      {m.consent}{" "}
                      <Link to="/privacy" target="_blank" rel="noreferrer">
                        {m.privacy} ↗
                      </Link>
                    </span>
                  </label>
                </>
              )}
              <div className="honeypot" aria-hidden="true">
                <label htmlFor={id + "trap"}>Leave blank</label>
                <input
                  id={id + "trap"}
                  tabIndex={-1}
                  autoComplete="off"
                  value={data.website}
                  onChange={(e) => update("website", e.target.value)}
                />
              </div>
              {error && (
                <p className="dm-error" role="alert">
                  {error}
                </p>
              )}
              {!loading && !acceptingRequests && (
                <p className="dm-alert">
                  {m.unavailable} <Link to="/contact">{m.contactTeam} ↗</Link>
                </p>
              )}
              <div className="dm-wizard-actions">
                {step > 0 && (
                  <button
                    className="button secondary"
                    type="button"
                    disabled={busy}
                    onClick={() => go(step - 1)}
                  >
                    {m.back}
                  </button>
                )}
                <button
                  className="button"
                  type="submit"
                  disabled={
                    busy ||
                    loading ||
                    (step === 4 &&
                      (!data.consent || !acceptingRequests || !estimate))
                  }
                >
                  {busy ? m.submitting : step === 4 ? m.submit : m.next}
                </button>
              </div>
            </form>
          </div>
          <aside className="dm-wizard-summary">
            <EstimateSummary estimate={estimate} />
            <p>{m.exclusions.join(" · ")}</p>
          </aside>
        </section>
      )}
    </div>
  );
}
function marketingIndustry(index) {
  return [
    "Retail / e-commerce",
    "Food & hospitality",
    "Beauty & wellness",
    "Professional services",
    "Real estate",
    "Education",
    "Local trades",
    "Other",
  ][index];
}
