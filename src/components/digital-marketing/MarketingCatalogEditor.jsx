import React, { useState } from "react";
import {
  BILLING_TYPES,
  marketingConfigSchema,
} from "../../../shared/marketing";
import { useMarketingCopy } from "./MarketingComponents";

export default function MarketingCatalogEditor({ initial, onSave, busy }) {
  const { m } = useMarketingCopy();
  const [draft, setDraft] = useState(() => structuredClone(initial));
  const [error, setError] = useState("");
  function plan(index, key, value) {
    setDraft((previous) => ({
      ...previous,
      plans: previous.plans.map((p, i) =>
        i === index ? { ...p, [key]: value } : p,
      ),
    }));
  }
  function addon(index, key, value) {
    setDraft((previous) => ({
      ...previous,
      addons: previous.addons.map((p, i) =>
        i === index ? { ...p, [key]: value } : p,
      ),
    }));
  }
  function feature(index, lang, value) {
    const lines = value.split("\n");
    const current = draft.plans[index].features;
    const size = Math.max(lines.length, current.length);
    plan(
      index,
      "features",
      Array.from({ length: size }, (_, i) => ({
        ...current[i],
        en: current[i]?.en || "",
        ar: current[i]?.ar || "",
        [lang]: lines[i] || "",
      })).filter((f) => f.en || f.ar),
    );
  }
  const pairInputs = (pair, change) =>
    ["en", "ar"].map((lang) => (
      <label key={lang}>
        {lang === "en" ? m.nameEn : m.nameAr}
        <input
          dir={lang === "ar" ? "rtl" : "ltr"}
          required
          maxLength={160}
          value={pair[lang]}
          onChange={(e) => change({ ...pair, [lang]: e.target.value })}
        />
      </label>
    ));
  return (
    <form
      className="dm-admin-editor"
      onSubmit={async (e) => {
        e.preventDefault();
        const result = marketingConfigSchema.safeParse(draft);
        if (!result.success) {
          setError(m.invalid);
          return;
        }
        setError("");
        await onSave(result.data);
      }}
    >
      <p>{m.catalogHelp}</p>
      {draft.plans.map((p, i) => (
        <fieldset key={p.id}>
          <legend>{p.name.en}</legend>
          <div className="form-grid">
            {pairInputs(p.name, (value) => plan(i, "name", value))}
            <label>
              {m.price}
              <input
                type="number"
                required
                min="0"
                max="1000000"
                step="0.01"
                value={p.monthlyFils / 100}
                onChange={(e) =>
                  plan(
                    i,
                    "monthlyFils",
                    Math.round(Number(e.target.value) * 100),
                  )
                }
              />
            </label>
            {[
              ["platformLimit", m.platforms, 1, 4],
              ["posts", m.posts, 0, 100],
              ["reels", m.reels, 0, 100],
            ].map(([key, label, min, max]) => (
              <label key={key}>
                {label}
                <input
                  type="number"
                  required
                  min={min}
                  max={max}
                  step="1"
                  value={p[key]}
                  onChange={(e) => plan(i, key, Number(e.target.value))}
                />
              </label>
            ))}
            <label>
              {m.featuresEn}
              <textarea
                required
                rows={8}
                value={p.features.map((f) => f.en).join("\n")}
                onChange={(e) => feature(i, "en", e.target.value)}
              />
            </label>
            <label>
              {m.featuresAr}
              <textarea
                dir="rtl"
                required
                rows={8}
                value={p.features.map((f) => f.ar).join("\n")}
                onChange={(e) => feature(i, "ar", e.target.value)}
              />
            </label>
          </div>
          <div className="dm-options">
            <label>
              <input
                type="checkbox"
                checked={p.active}
                onChange={(e) => plan(i, "active", e.target.checked)}
              />
              {m.active}
            </label>
            <label>
              <input
                type="checkbox"
                checked={p.recommended}
                onChange={(e) => plan(i, "recommended", e.target.checked)}
              />
              {m.recommended}
            </label>
          </div>
        </fieldset>
      ))}
      <h2>{m.extras}</h2>
      {draft.addons.map((a, i) => (
        <details key={a.id} className="dm-admin-addon">
          <summary>
            {a.title.en} · {m.billing[a.billing]}
          </summary>
          <div className="form-grid">
            {pairInputs(a.title, (value) => addon(i, "title", value))}
            <label>
              {m.price}
              <input
                type="number"
                min="0"
                max="1000000"
                step="0.01"
                required={a.priceFils !== null}
                disabled={a.priceFils === null}
                value={a.priceFils === null ? "" : a.priceFils / 100}
                onChange={(e) =>
                  addon(
                    i,
                    "priceFils",
                    Math.round(Number(e.target.value) * 100),
                  )
                }
              />
            </label>
            <label>
              {m.billingLabel}
              <select
                value={a.billing}
                onChange={(e) => addon(i, "billing", e.target.value)}
              >
                {BILLING_TYPES.map((value) => (
                  <option key={value} value={value}>
                    {m.billing[value]}
                  </option>
                ))}
              </select>
            </label>
            {["en", "ar"].map((lang) => (
              <label key={lang}>
                {lang === "en" ? m.scopeEn : m.scopeAr}
                <textarea
                  dir={lang === "ar" ? "rtl" : "ltr"}
                  required
                  maxLength={1800}
                  rows={3}
                  value={a.scope[lang]}
                  onChange={(e) =>
                    addon(i, "scope", { ...a.scope, [lang]: e.target.value })
                  }
                />
              </label>
            ))}
          </div>
          <div className="dm-options">
            <label>
              <input
                type="checkbox"
                checked={a.active}
                onChange={(e) => addon(i, "active", e.target.checked)}
              />
              {m.active}
            </label>
            <label>
              <input
                type="checkbox"
                checked={a.priceFils === null}
                onChange={(e) =>
                  addon(i, "priceFils", e.target.checked ? null : 0)
                }
              />
              {m.reviewPrice}
            </label>
          </div>
        </details>
      ))}
      <fieldset>
        <legend>{m.terms}</legend>
        <div className="form-grid">
          {["en", "ar"].map((lang) => (
            <label key={lang}>
              {lang === "en" ? m.termsEn : m.termsAr}
              <textarea
                dir={lang === "ar" ? "rtl" : "ltr"}
                required
                minLength={10}
                maxLength={1800}
                rows={8}
                value={draft.terms[lang]}
                onChange={(e) =>
                  setDraft((previous) => ({
                    ...previous,
                    terms: { ...previous.terms, [lang]: e.target.value },
                  }))
                }
              />
            </label>
          ))}
          <label>
            {m.validityDays}
            <input
              type="number"
              required
              min="1"
              max="90"
              step="1"
              value={draft.validityDays}
              onChange={(e) =>
                setDraft((previous) => ({
                  ...previous,
                  validityDays: Number(e.target.value),
                }))
              }
            />
          </label>
        </div>
        <label>
          {m.internalNotes}
          <textarea
            rows={3}
            maxLength={3000}
            value={draft.internalNotes}
            onChange={(e) =>
              setDraft((previous) => ({
                ...previous,
                internalNotes: e.target.value,
              }))
            }
          />
        </label>
        <small>{m.internalOnly}</small>
      </fieldset>
      {error && (
        <p className="dm-error" role="alert">
          {error}
        </p>
      )}
      <button className="button" disabled={busy}>
        {busy ? m.submitting : m.saveCatalog}
      </button>
    </form>
  );
}
