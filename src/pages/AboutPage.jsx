import React from "react";
import { Link } from "react-router-dom";
import { useContent } from "../content";
import AboutCompany from "../components/AboutCompany";
import SEO from "../components/SEO";
import { CTA } from "../components/Marketing";
export default function AboutPage() {
  const { c, lang } = useContent();
  return (
    <>
      <SEO title={c.nav.about} description={c.descriptions.about} />
      <section className="about-hero about-hero--photo">
        <img className="about-hero-photo" src={`${import.meta.env.BASE_URL || "/"}images/team/founders-meeting-ai.webp`} width="1536" height="1024" alt="" aria-hidden="true" decoding="async" fetchpriority="high" />
        <div className="about-orbit" aria-hidden="true" />
        <div className="page-intro shell about-intro">
          <span className="eyebrow">AXIROVA / {c.nav.about}</span>
          <h1>{lang === "ar" ? "نبدأ بفهم أعمالك." : "Understand the business."}<br /><span>{lang === "ar" ? "ثم نبني لما بعدها." : "Build what comes next."}</span></h1>
          <p>{c.aboutText}</p>
          <div className="button-row">
            <Link className="button" to="/contact">
              {c.start} <span aria-hidden="true">↗</span>
            </Link>
            <Link className="text-link" to="/work">
              {c.nav.work} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
      <AboutCompany />
      <CTA />
    </>
  );
}
