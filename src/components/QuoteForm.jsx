import React, { useEffect, useId, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { formCopy } from "../content/formCopy";
import { useContent } from "../content";
import { services, products } from "../content/catalog";
import { createLeadSchema } from "../../shared/leadSchema";
export default function QuoteForm({
  demo = false,
  intent = "project",
  initialMessage = "",
}) {
  const { c, lang, pick } = useContent();
  const cForm = formCopy[lang];
  const t = (en, ar) => lang === "ar" ? ar : en;
  const id = useId();
  const submission = useRef(null);
  const [status, setStatus] = useState("");
  const [params] = useSearchParams();
  const selected = params.get("product") || params.get("service");
  const choices = demo || intent === "support" ? products : [...services, ...products];
  const preselection = choices.some(item => item.slug === selected) ? selected : "";
  const support = intent === "support";
  const {
    register,
    handleSubmit,
    reset,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(createLeadSchema(cForm)),
    defaultValues: {
      name: "",
      company: "",
      email: "",
      whatsapp: "",
      service: preselection,
      budget: support ? "not-applicable" : "",
      urgency: "normal",
      message: initialMessage,
      website: "",
      consent: false,
    },
  });
  useEffect(() => {
    clearErrors();
  }, [lang, clearErrors]);
  const submit = async (values) => {
    setStatus("");
    try {
      const fingerprint = JSON.stringify({ ...values, lang, demo });
      if (submission.current?.fingerprint !== fingerprint)
        submission.current = { fingerprint, id: crypto.randomUUID() };
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          message:
            intent !== "project"
              ? `[${intent.toUpperCase()}]${support ? ` Priority: ${values.urgency}` : ""}\n\n${values.message}`
              : values.message,
          submissionId: submission.current.id,
          lang,
          type: demo ? "demo" : intent,
        }),
      });
      if (!response.ok) throw new Error();
      setStatus("success");
      reset();
      submission.current = null;
    } catch {
      setStatus("error");
    }
  };
  const field = (name, type = "text", required = false) => (
    <div className="field" key={name}>
      <label htmlFor={id + name}>
        {cForm[name]} {required ? "*" : ""}
      </label>
      <input
        id={id + name}
        type={type}
        dir={type === "email" || type === "tel" ? "ltr" : undefined}
        placeholder={{name:t("Your full name", "اسمك الكامل"),company:t("Company or project name", "اسم الشركة أو المشروع"),email:"you@company.com",whatsapp:"+971 …"}[name]}
        {...register(name)}
        autoComplete={
          {
            name: "name",
            company: "organization",
            email: "email",
            whatsapp: "tel",
          }[name]
        }
        aria-invalid={!!errors[name]}
        aria-describedby={errors[name] ? id + name + "-error" : undefined}
      />
      {errors[name] && (
        <span id={id + name + "-error"} className="error">
          {errors[name].message}
        </span>
      )}
    </div>
  );
  return (
    <form className="quote-form" onSubmit={handleSubmit(submit)} noValidate>
      <p className="form-note">{cForm.note}</p>
      <fieldset className="enquiry-group"><legend><span>01</span>{t("A little about you", "لنتعرف عليك")}</legend>
      <div className="form-grid">
        {field("name", "text", true)}
        {field("company", "text", true)}
        {field("email", "email")}
        {field("whatsapp", "tel")}
      </div></fieldset>
      <fieldset className="enquiry-group"><legend><span>02</span>{support?t("How can we help?","كيف نساعدك؟"):t("Your next project", "مشروعك القادم")}</legend>
      <div className="form-grid">
        <div className="field">
          <label htmlFor={id + "service"}>
            {demo || support ? c.nav.products : cForm.service} *
          </label>
          <select
            id={id + "service"}
            {...register("service")}
            aria-invalid={!!errors.service}
            aria-describedby={errors.service ? id + "service-error" : undefined}
          >
            <option value="">{cForm.choose}</option>
            {choices.map((s) => (
              <option key={s.slug} value={s.slug}>
                {pick(s.title)}
              </option>
            ))}
          </select>
          {errors.service && (
            <span id={id + "service-error"} className="error">
              {errors.service.message}
            </span>
          )}
        </div>
        {support ? (
          <div className="field">
            <label htmlFor={id + "urgency"}>{cForm.urgency}</label>
            <select id={id + "urgency"} {...register("urgency")}>
              {cForm.priorities.map((label, i) => (
                <option key={label} value={["low", "normal", "high"][i]}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        ) : (
          <div className="field">
            <label htmlFor={id + "budget"}>{cForm.budget} *</label>
            <select
              id={id + "budget"}
              {...register("budget")}
              aria-invalid={!!errors.budget}
              aria-describedby={errors.budget ? id + "budget-error" : undefined}
            >
              <option value="">{cForm.choose}</option>
              {cForm.budgets.map((b, i) => (
                <option key={b} value={String(i)}>
                  {b}
                </option>
              ))}
            </select>
            {errors.budget && (
              <span id={id + "budget-error"} className="error">
                {errors.budget.message}
              </span>
            )}
          </div>
        )}
      </div>
      <div className="field">
        <label htmlFor={id + "message"}>{cForm.message} *</label>
        <textarea
          id={id + "message"}
          rows="4"
          placeholder={t("What would you like to build or improve? Tell us about your goals and the challenges you want to solve.", "ما الذي تريد بناءه أو تحسينه؟ أخبرنا بأهدافك والتحديات التي تريد حلها.")}
          {...register("message")}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? id + "message-error" : undefined}
        />
        {errors.message && (
          <span id={id + "message-error"} className="error">
            {errors.message.message}
          </span>
        )}
      </div>
      </fieldset>
      <div className="honeypot" aria-hidden="true">
        <label htmlFor={id + "website"}>{cForm.website}</label>
        <input
          id={id + "website"}
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>
      <label className="consent">
        <input
          type="checkbox"
          {...register("consent")}
          aria-invalid={!!errors.consent}
          aria-describedby={errors.consent ? id + "consent-error" : undefined}
        />
        <span>
          {cForm.consent} <Link to="/privacy">{cForm.privacy}</Link>
        </span>
      </label>
      {errors.consent && (
        <p id={id + "consent-error"} className="error">
          {errors.consent.message}
        </p>
      )}
      <button className="button" disabled={isSubmitting} type="submit">
        {isSubmitting ? cForm.sending : cForm.send}
        <span aria-hidden>↗</span>
      </button>
      <div role="status" aria-live="polite">
        {status && (
          <p className={status === "error" ? "error" : "success"}>
            {cForm[status]}
          </p>
        )}
      </div>
    </form>
  );
}
