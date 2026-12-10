import React from "react";
import { useContent } from "../content";
import { SITE } from "../utils/siteData";
import { legalCopy } from "../content/legalCopy";
import SEO from "../components/SEO";
export default function Legal({ type }) {
  const { c, lang } = useContent();
  const legal = legalCopy[lang];
  const page = legal[type];
  const title = c.nav[type];
  return (
    <>
      <SEO title={title} description={page.description} noindex />
      <article className="page-intro shell reading">
        <h1>{title}</h1>
        {legal.draft && <p className="notice">{legal.draft}</p>}
        <p>{legal.updated}</p>
        {page.sections.map(([heading, text]) => (
          <section key={heading}>
            <h2>{heading}</h2>
            <p>{text}</p>
          </section>
        ))}
        <a className="text-link" href={`mailto:${SITE.email}`}>
          {SITE.email}
        </a>
      </article>
    </>
  );
}
