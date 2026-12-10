import React, { useRef, useState } from "react";
import { useContent } from "../content";
export default function InterfaceViewer({ src, alt, children, className = "" }) {
  const { lang } = useContent();
  const dialog = useRef(null);
  const [opened, setOpened] = useState(false);
  return <>
    <button type="button" className={className} onClick={() => { setOpened(true); dialog.current.showModal(); }} aria-label={alt}>{children}</button>
    <dialog className="interface-dialog" ref={dialog} onClose={() => setOpened(false)}>
      <div className="interface-dialog-heading"><strong>{lang === "ar" ? "واجهة فعلية من النظام" : "Actual application interface"}</strong><button type="button" onClick={() => dialog.current.close()} aria-label={lang === "ar" ? "أغلق الصورة" : "Close image"}>×</button></div>
      {opened && <img src={src} alt={alt} />}<p>{alt}</p>
    </dialog>
  </>;
}
