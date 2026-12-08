import React, { useState } from "react";
import { CLIENT_LOGOS } from "../utils/siteData";
import { useContent } from "../content";

export default function ClientLogos() {
  const { c, lang } = useContent();
  const [paused, setPaused] = useState(false);
  const logos = duplicate => <ul className="brand-marquee-group" aria-hidden={duplicate ? true : undefined}>{CLIENT_LOGOS.map(client => <li key={client.logo}><img src={`${import.meta.env.BASE_URL || "/"}images/clients/${client.logo}`} alt={duplicate ? "" : client.name} width="200" height="200" loading="lazy" decoding="async" /></li>)}</ul>;
  return <section className="trusted-brands brands-marquee" aria-labelledby="trusted-brands-title"><div className="shell"><h2 id="trusted-brands-title">{c.brands.title}</h2><button className="brand-marquee-pause" type="button" onClick={() => setPaused(!paused)} aria-pressed={paused}>{lang === "ar" ? (paused ? "تشغيل الحركة" : "إيقاف الحركة مؤقتاً") : (paused ? "Play logos" : "Pause logos")}</button><div className="brand-marquee-window" tabIndex={0} aria-label={lang === "ar" ? "شعارات العلامات التجارية" : "Brand logos"}><div className="brand-marquee-track" style={paused ? { animationPlayState: "paused" } : undefined}>{logos(false)}{logos(true)}</div></div></div></section>;
}
