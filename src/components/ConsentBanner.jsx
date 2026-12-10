import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

// Loaded only when a visitor has no stored choice or opens Cookie settings.
// The choice is stored and applied by window.axirovaConsent, defined in index.html.
const copy = {
  en: {
    title: "Your privacy choices",
    intro: "We use necessary storage to run this website. With your permission, we also use Google Analytics to understand how the website is used. Nothing optional runs until you choose.",
    policy: "Privacy notice",
    necessaryOnly: "Necessary only",
    acceptAll: "Accept all",
    customise: "Choose categories",
    save: "Save choices",
    necessary: ["Necessary", "Language and theme preferences, and abuse protection for forms. Always on."],
    analytics: ["Analytics", "Google Analytics 4 measures visits, scrolling, link clicks and form interactions. Sets cookies such as _ga."],
    marketing: ["Marketing", "Advertising and remarketing tracking. Not used at present; stays off unless you allow it."],
  },
  ar: {
    title: "خيارات الخصوصية",
    intro: "نستخدم التخزين الضروري لتشغيل هذا الموقع. وبإذنك نستخدم أيضاً Google Analytics لفهم كيفية استخدام الموقع. لا يعمل أي شيء اختياري قبل أن تختار.",
    policy: "إشعار الخصوصية",
    necessaryOnly: "الضرورية فقط",
    acceptAll: "قبول الكل",
    customise: "اختيار الفئات",
    save: "حفظ الاختيارات",
    necessary: ["الضرورية", "تفضيلات اللغة والمظهر، وحماية النماذج من إساءة الاستخدام. مفعّلة دائماً."],
    analytics: ["التحليلات", "يقيس Google Analytics 4 الزيارات والتمرير والنقر على الروابط والتفاعل مع النماذج. ويضع ملفات تعريف ارتباط مثل _ga."],
    marketing: ["التسويق", "تتبع الإعلانات وإعادة الاستهداف. غير مستخدم حالياً، ويبقى متوقفاً ما لم تسمح به."],
  },
};

export default function ConsentBanner({ onClose }) {
  const { lang } = useLanguage();
  const t = copy[lang] || copy.en;
  const current = window.axirovaConsent?.get();
  const [details, setDetails] = useState(Boolean(current));
  const [choice, setChoice] = useState({ analytics: Boolean(current?.analytics), marketing: Boolean(current?.marketing) });
  const panel = useRef(null);
  // Return keyboard focus to whatever opened the banner (the footer link when reopened).
  const opener = useRef(document.activeElement);
  useEffect(() => {
    if (current) panel.current?.querySelector("input:not(:disabled), button")?.focus();
  }, []);
  const save = (next) => {
    window.axirovaConsent?.set(next);
    const back = opener.current;
    onClose();
    if (back && back !== document.body) back.focus();
  };
  const toggle = (key) => (event) => setChoice({ ...choice, [key]: event.target.checked });
  return (
    <section className="consent-banner" role="dialog" aria-modal="false" aria-labelledby="consent-title" ref={panel}>
      <h2 id="consent-title">{t.title}</h2>
      <p>
        {t.intro} <Link to="/privacy">{t.policy}</Link>
      </p>
      {details && (
        <fieldset className="consent-options">
          <legend className="sr-only">{t.title}</legend>
          {["necessary", "analytics", "marketing"].map((key) => (
            <label key={key}>
              <input
                type="checkbox"
                checked={key === "necessary" || choice[key]}
                disabled={key === "necessary"}
                aria-labelledby={`consent-${key}`}
                aria-describedby={`consent-${key}-note`}
                onChange={key === "necessary" ? undefined : toggle(key)}
              />
              <span>
                <strong id={`consent-${key}`}>{t[key][0]}</strong>
                <small id={`consent-${key}-note`}>{t[key][1]}</small>
              </span>
            </label>
          ))}
        </fieldset>
      )}
      <div className="consent-actions">
        <button type="button" onClick={() => save({ analytics: false, marketing: false })}>
          {t.necessaryOnly}
        </button>
        {details ? (
          <button type="button" onClick={() => save(choice)}>
            {t.save}
          </button>
        ) : (
          <button type="button" onClick={() => setDetails(true)}>
            {t.customise}
          </button>
        )}
        <button type="button" onClick={() => save({ analytics: true, marketing: true })}>
          {t.acceptAll}
        </button>
      </div>
    </section>
  );
}
