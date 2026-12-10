import React from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useContent } from "../content";
import { SITE } from "../utils/siteData";
import { products, services } from "../content/catalog";
import QuoteForm from "../components/QuoteForm";
import SEO from "../components/SEO";
import { metaDescriptions } from "../content/seoContent";
export default function ContactPage({ demo = false }) {
  const { c, lang, pick } = useContent();
  const [params] = useSearchParams();
  const ar=lang==="ar", quote=params.get("intent")==="quotation";
  const intent=["quotation","lead","project"].includes(params.get("intent"))?params.get("intent"):"project";
  const isDemo=demo||params.get("intent")==="demo";
  const selected=[...products,...services].find(i=>i.slug===(params.get("product")||params.get("service")));
  const booking=import.meta.env.VITE_BOOKING_URL;
  const title=isDemo?c.booking.title:quote?(ar?"حدثنا عمّا تريد بناءه.":"Tell us what you want to build."):(ar?"حوار يفتح خطوة مفيدة.":"A conversation. A useful next step.");
  return <>
    <SEO title={isDemo?c.demo:quote?(ar?"اطلب عرض سعر":"Request a Quote"):c.nav.contact} description={isDemo?c.booking.text:quote?c.descriptions.contact:metaDescriptions["/contact"][ar?"ar":"en"]} />
    <section className="contact-page-intro"><div className="page-intro shell"><span className="eyebrow">AXIROVA / {c.region}</span><h1>{title}</h1><p>{isDemo?c.booking.text:c.descriptions.contact}</p><div className="enquiry-hero-tags"><span>{ar?"برمجيات وتطبيقات":"Software & apps"}</span><span>{ar?"ذكاء اصطناعي وأتمتة":"AI & automation"}</span><span>{ar?"العربية والإنجليزية":"Arabic & English"}</span></div></div></section>
    <section className="shell section contact-grid">
      <div className="form-card"><span className="section-label">{ar?"لنبدأ معاً":"LET’S BUILD WHAT’S NEXT"}</span><h2>{quote?(ar?"حدد نطاق الطلب.":"Shape your request."):c.contactUs}</h2>
        <nav className="contact-intents" aria-label={ar?"نوع الاستفسار":"Enquiry type"}><Link to="/contact" aria-current={!quote&&!isDemo?"page":undefined}>{c.nav.contact}</Link><Link to="/contact?intent=quotation" aria-current={quote?"page":undefined}>{ar?"طلب عرض سعر":"Request a Quote"}</Link><Link to="/request-demo" aria-current={isDemo?"page":undefined}>{c.demo}</Link></nav>
        {selected&&<p className="enquiry-context">{ar?"سياق الطلب — يمكنك تغيير الاختيار أدناه:":"Request context — you can change the selection below:"} <strong>{pick(selected.title)}</strong></p>}
        <QuoteForm key={`${isDemo}-${intent}-${selected?.slug||""}`} demo={isDemo} intent={intent} />
      </div>
      <aside className="enquiry-aside"><div className="enquiry-next"><span className="section-label">{ar?"الخطوة التالية":"WHAT HAPPENS NEXT"}</span><h2>{ar?"فكرتك. وخطوة واضحة للأمام.":"Your idea. A clear way forward."}</h2><ol>{[[ar?"شارك فكرتك":"Share your idea",ar?"أخبرنا بما تريد تحقيقه، حتى لو كان في بدايته.":"Tell us what you want to achieve, even if it’s early."],[ar?"نراجع احتياجك":"We review your needs",ar?"نفهم الأولويات ونسأل عن التفاصيل المهمة.":"We understand your priorities and clarify the details."],[ar?"نحدد الخطوة المناسبة":"Agree the next step",ar?"نناقش النطاق والحل الأنسب لمشروعك.":"Discuss the scope and a suitable approach together."]].map(([heading,body],i)=><li key={heading}><span aria-hidden="true">0{i+1}</span><div><h3>{heading}</h3><p>{body}</p></div></li>)}</ol></div><h2>{ar?"لنتحدث عن العمل.":"Let’s talk about the work."}</h2><p>{ar?"تفضل التواصل مباشرة؟ اختر البريد أو الهاتف أو واتساب.":"Prefer a direct conversation? Choose email, phone or WhatsApp."}</p><a href={`mailto:${SITE.email}`}><bdi>{SITE.email}</bdi> ↗</a><a href={`tel:${SITE.phone.replace(/\s/g,"")}`}><bdi>{SITE.phone}</bdi></a><a href={`https://wa.me/${SITE.phone.replace(/\D/g,"")}`} target="_blank" rel="noreferrer">{c.whatsapp} ↗</a><p>{c.region}</p>
        {isDemo&&<div className="booking-placeholder">{booking?<><a className="text-link" href={booking} target="_blank" rel="noreferrer">{c.booking.open} ↗</a><iframe title={c.booking.title} src={booking} loading="lazy" referrerPolicy="no-referrer" sandbox="allow-scripts allow-forms allow-same-origin allow-popups" /></>:<p>{c.booking.placeholder}</p>}</div>}
      </aside>
    </section>
  </>;
}
