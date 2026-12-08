import React from "react";
import { useContent } from "../content";
import { SITE } from "../utils/siteData";
import { legalCopy } from "../content/legalCopy";
import SEO from "../components/SEO";
export default function Legal({ type }) {
  const { c, lang } = useContent();
  const legal = legalCopy[lang];
  const title = c.nav[type];
  return (
    <>
      <SEO title={title} description={legal.draft} noindex />
      <article className="page-intro shell reading">
        <h1>{title}</h1>
        <p className="notice">{legal.draft}</p>
        <p>{legal[type]}</p>
        <a className="text-link" href={`mailto:${SITE.email}`}>
          {SITE.email}
        </a>
      </article>
    </>
  );
}
