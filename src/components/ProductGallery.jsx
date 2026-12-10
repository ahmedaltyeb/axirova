import React, { useState } from "react";
import { useContent } from "../content";
import InterfaceViewer from "./InterfaceViewer";
export default function ProductGallery({ item }) {
  const { c, pick, lang }=useContent();
  const [selected,setSelected]=useState(0);
  if(!item.gallery)return null;
  const screen=item.gallery[Math.min(selected,item.gallery.length-1)];
  const base=import.meta.env.BASE_URL||"/";
  return <div className="product-gallery"><h2>{c.detail.gallery}</h2><p>{pick(item.galleryCaption||item.image.caption)}</p>
    <div className="workflow-tabs" role="group" aria-label={c.detail.gallery}>{item.gallery.map((s,i)=><button key={pick(s.src)} type="button" aria-pressed={selected===i} onClick={()=>setSelected(i)}>{pick(s.title)}</button>)}</div>
    <figure className="workflow-stage"><InterfaceViewer src={`${base}${pick(screen.src)}`} alt={pick(screen.alt)} className="workflow-open"><img src={`${base}${pick(screen.preview||screen.src)}`} alt={pick(screen.alt)} width={screen.previewWidth||screen.width} height={screen.previewHeight||screen.height} loading="lazy" decoding="async" /></InterfaceViewer><figcaption>{pick(screen.title)} <a href={`${base}${pick(screen.src)}`} target="_blank" rel="noreferrer">{lang==="ar"?"افتح اللقطة الأصلية":"Open original capture"} ↗</a></figcaption></figure>
  </div>;
}
