import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useContent } from "../content";
import { automationFaq } from "../content/serviceAnswers";
import SEO from "./SEO";
import { automationAreas, automationLifecycle, workflowExamples, integrationGroups, automationIndustries } from "../content/automation";
import "../styles/automation.css";

const iconPaths = {
  flow: "M5 4h5v5H5zM14 15h5v5h-5zM8 9v7h6M10 6h7v9",
  users: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M17 4a4 4 0 0 1 0 8M22 21v-2a4 4 0 0 0-3-3.9M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
  chat: "M21 11a8 8 0 0 1-8 8H6l-4 3V11a9 9 0 0 1 19 0ZM7 10h9M7 14h5",
  document: "M14 2H5v20h14V7ZM14 2v6h5M8 12h8M8 16h6",
  wallet: "M3 6h17v15H3ZM3 6V3h14v3M15 11h6v6h-6ZM17 14h1",
  badge: "M8 3h8v4H8ZM5 5H3v17h18V5h-2M8 12h8M8 17h5",
  box: "m12 2 9 5v10l-9 5-9-5V7ZM3 7l9 5 9-5M12 12v10M7 4l9 5",
  chart: "M3 3v18h18M7 16v-5M12 16V7M17 16v-9",
  layers: "m12 2 10 5-10 5L2 7ZM2 12l10 5 10-5M2 17l10 5 10-5",
  spark: "m12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3ZM20 2v4M18 4h4",
  search: "M21 21l-6-6M17 9a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z",
  code: "m8 5-6 7 6 7M16 5l6 7-6 7M14 3l-4 18",
  shield: "m12 2 9 4v6c0 6-9 10-9 10S3 18 3 12V6ZM8 12l3 3 5-6",
  rocket: "M14 3c4-2 7-1 7-1s1 3-1 7l-8 8-5-5ZM14 3H7l-4 6h7M20 9v7l-6 5v-7M5 16l-3 6 6-3",
  pulse: "M2 12h5l3-9 4 18 3-9h5",
  refresh: "M20 7a9 9 0 1 0 1 10M20 2v6h-6",
  clock: "M12 7v5l4 3M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z",
  check: "m4 12 5 5L20 6",
  health: "M8 3h8v5h5v8h-5v5H8v-5H3V8h5Z",
  bag: "M4 7h16v15H4ZM8 7V5a4 4 0 0 1 8 0v2",
  truck: "M1 4h13v13H1ZM14 9h5l4 5v3h-9M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM21 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  building: "M4 22V3h13v19M17 12h4v10M8 7h5M8 12h5M8 17h5",
  settings: "m12 2 2 4 5-1 2 4-3 3 3 3-2 4-5-1-2 4-2-4-5 1-2-4 3-3-3-3 2-4 5 1ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
};
function AutoIcon({ name, className = "" }) {
  return <svg className={`auto-icon ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={iconPaths[name] || iconPaths.flow} /></svg>;
}
function Heading({ label, title, children, id }) {
  return <header className="auto-heading"><span className="auto-eyebrow">{label}</span><h2 id={id}>{title}</h2>{children && <p>{children}</p>}</header>;
}
function HeroWorkflow({ t }) {
  return <div className="auto-scene" aria-label={t("Illustrative connected workflow with human review", "مسار توضيحي مترابط مع مراجعة بشرية")}>
    <div className="auto-scene-grid" aria-hidden="true" />
    <svg className="auto-scene-lines" viewBox="0 0 500 440" aria-hidden="true"><path d="M105 102H180Q250 102 250 190M395 102H320Q250 102 250 190M250 240V306Q250 340 180 340H105M250 240V306Q250 340 320 340H395" /></svg>
    <div className="auto-scene-node auto-node-input"><AutoIcon name="document" /><span>{t("Your applications", "تطبيقاتك")}</span><small>{t("Events & data", "أحداث وبيانات")}</small></div>
    <div className="auto-scene-node auto-node-rules"><AutoIcon name="flow" /><span>{t("Business rules", "قواعد العمل")}</span><small>{t("Triggers & conditions", "محفزات وشروط")}</small></div>
    <div className="auto-scene-core"><AutoIcon name="spark" /><strong>{t("AI + Automation", "ذكاء + أتمتة")}</strong><small>{t("Interpret. Connect. Act.", "تفسير. ربط. تنفيذ.")}</small></div>
    <div className="auto-scene-node auto-node-review"><AutoIcon name="users" /><span>{t("Human review", "مراجعة بشرية")}</span><small>{t("Approve & guide", "اعتماد وتوجيه")}</small></div>
    <div className="auto-scene-node auto-node-result"><AutoIcon name="layers" /><span>{t("Connected systems", "أنظمة مترابطة")}</span><small>{t("Records & actions", "سجلات وإجراءات")}</small></div>
    <span className="auto-scene-caption">{t("Illustrative architecture", "بنية توضيحية")}</span>
  </div>;
}

export function Lifecycle({ t, pick }) {
  const [selected, setSelected] = useState(0);
  const stage = automationLifecycle[selected];
  return <div className="auto-lifecycle">
    <ol className="auto-stage-track" aria-label={t("Automation project stages", "مراحل مشروع الأتمتة")}>
      {automationLifecycle.map((s, i) => <li key={s.title[0]}>
        <button type="button" className={`auto-stage ${i === selected ? "is-selected" : ""}`} aria-pressed={i === selected} aria-controls="automation-stage-detail" onClick={() => setSelected(i)}>
          <span className="auto-stage-orb"><AutoIcon name={s.icon} /><small>{String(i + 1).padStart(2, "0")}</small></span><strong>{pick(s.title)}</strong><span>{pick(s.summary)}</span>
        </button>
      </li>)}
    </ol>
    <div className="auto-cycle-return"><svg viewBox="0 0 1000 35" preserveAspectRatio="none" aria-hidden="true"><path d="M990 0V15Q990 30 970 30H30Q10 30 10 15V0M5 7l5-7 5 7" /></svg><span><AutoIcon name="refresh" />{t("Continuous improvement: optimise, then discover what’s next", "تحسين مستمر: نحسّن ثم نكتشف الاحتياج التالي")}</span></div>
    <div id="automation-stage-detail" className="auto-stage-detail" role="region" aria-label={t("Selected stage details", "تفاصيل المرحلة المحددة")} aria-live="polite" aria-atomic="true">
      <span className="auto-detail-number" aria-hidden="true">{String(selected + 1).padStart(2, "0")}</span>
      <div><h3>{pick(stage.title)}</h3><p>{pick(stage.detail)}</p></div>
      <div className="auto-stage-output"><small>{t("What you leave with", "مخرج المرحلة")}</small><strong>{pick(stage.output)}</strong></div>
    </div>
  </div>;
}

export function WorkflowDemo({ t, pick }) {
  const [example, setExample] = useState(0);
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const workflow = workflowExamples[example];
  useEffect(() => {
    if (!running) return undefined;
    const timer = window.setTimeout(() => {
      if (step >= workflow.steps.length - 1) setRunning(false);
      else setStep(step + 1);
    }, 1400);
    return () => window.clearTimeout(timer);
  }, [running, step, workflow]);
  const choose = (i) => { setExample(i); setStep(0); setRunning(false); };
  const play = () => { if (running) setRunning(false); else { if (step === workflow.steps.length - 1) setStep(0); setRunning(true); } };
  const current = workflow.steps[step];
  return <div className="auto-demo">
    <div className="auto-demo-toolbar"><div className="auto-example-switch" role="group" aria-label={t("Choose a workflow example", "اختر مثالاً لمسار العمل")}>{workflowExamples.map((w, i) => <button type="button" key={w.id} onClick={() => choose(i)} aria-pressed={example === i}>{pick(w.title)}</button>)}</div><span className="auto-demo-label">{t("Illustrative example · no live connections", "مثال توضيحي · دون اتصالات فعلية")}</span></div>
    <div className="auto-demo-body">
      <ol className="auto-demo-steps" aria-label={pick(workflow.title)}>{workflow.steps.map((s, i) => <li key={s.title[0]} className={i <= step ? "is-reached" : ""}><button type="button" onClick={() => { setStep(i); setRunning(false); }} aria-current={i === step ? "step" : undefined} aria-controls="automation-workflow-detail"><span className="auto-demo-step-icon"><AutoIcon name={i < step ? "check" : s.icon} /></span><span><small>{String(i + 1).padStart(2, "0")}</small><strong>{pick(s.title)}</strong></span><span className="auto-demo-step-arrow" aria-hidden="true">↗</span></button></li>)}</ol>
      <div className="auto-demo-console" id="automation-workflow-detail" role="region" aria-label={t("Workflow step details", "تفاصيل خطوة المسار")}>
        <div className="auto-console-top"><span className={running ? "auto-status is-running" : "auto-status"} aria-hidden="true" /><span>{t("WORKFLOW PREVIEW", "معاينة المسار")}</span><span dir="ltr">{step + 1} / {workflow.steps.length}</span></div>
        <div className="auto-demo-focus" aria-live="polite" aria-atomic="true"><span className="auto-focus-icon"><AutoIcon name={current.icon} /></span><small>{pick(workflow.input)}</small><h3>{pick(current.title)}</h3><p>{pick(current.detail)}</p><div className="auto-demo-result"><AutoIcon name="check" /><span>{pick(current.result)}</span></div></div>
        <div className="auto-demo-controls"><button type="button" className="auto-button" onClick={play}>{running ? t("Pause example", "إيقاف المثال مؤقتاً") : step === workflow.steps.length - 1 ? t("Replay example", "إعادة المثال") : t("Run example", "تشغيل المثال")}<span aria-hidden="true">{running ? "Ⅱ" : "▷"}</span></button><button type="button" className="auto-reset" onClick={() => { setStep(0); setRunning(false); }}>{t("Reset", "إعادة ضبط")}</button></div>
        <p className="auto-console-note">{t("This simulation sends no data and performs no real business actions.", "هذه المحاكاة لا ترسل بيانات ولا تنفذ إجراءات أعمال فعلية.")}</p>
      </div>
    </div>
  </div>;
}

export default function AutomationService() {
  const { lang } = useContent();
  const t = (en, ar) => lang === "ar" ? ar : en;
  const pick = (pair) => pair[lang === "ar" ? 1 : 0];
  const contact = "/contact?intent=project&service=ai-automation";
  const consultation = `${contact}&source=automation-consultation`;
  const capabilities = [
    ["AI Solutions & Integration", "حلول الذكاء الاصطناعي وتكاملها", "/services/ai-solutions-integration"],
    ["AI Automation", "أتمتة الذكاء الاصطناعي", "#automation-solutions"],
    ["AI Agents", "وكلاء الذكاء الاصطناعي", "#automation-workflows"],
    ["Custom Software Development", "تطوير البرمجيات المخصصة", "/services/custom-software"],
    ["ERP, CRM & POS Solutions", "حلول ERP وCRM ونقاط البيع", "/services/erp-pos-systems"],
    ["API & System Integration", "تكامل الأنظمة وواجهات البرمجة", "/services/api-backend-development"],
    ["Software Quality Assurance", "ضمان جودة البرمجيات", "/services/quality-assurance-testing"],
    ["Ongoing Support & Optimisation", "الدعم والتحسين المستمر", contact],
  ];
  return <div className="automation-page" dir={lang === "ar" ? "rtl" : "ltr"}>
    <SEO faq={automationFaq[lang]} title={t("AI Automation for Business", "أتمتة الأعمال بالذكاء الاصطناعي")} description={t("AXIROVA designs, develops and integrates intelligent business workflows, from process discovery and testing to deployment, monitoring and optimisation.", "تصمم أكسيروفا مسارات أعمال ذكية وتطورها وتربطها، من اكتشاف العمليات واختبارها إلى الإطلاق والمراقبة والتحسين.")} service />
    <section className="auto-hero"><div className="shell auto-hero-grid"><div className="auto-hero-copy"><Link className="auto-breadcrumb" to="/services">{t("Services", "الخدمات")} / {t("AI Automation", "الأتمتة الذكية")}</Link><span className="auto-eyebrow">{t("CONNECTED WORK. HUMAN CONTROL.", "عمل مترابط. وتحكم بشري.")}</span><h1>{t("Automate Your Business.", "أتمت أعمالك.")} <span>{t("Accelerate Your Growth.", "وسرّع نموك.")}</span></h1><p>{t("Transform repetitive business processes into intelligent, connected workflows. AXIROVA designs, develops and integrates automation solutions that help businesses reduce manual work, improve operational efficiency and scale smarter.", "حوّل عمليات الأعمال المتكررة إلى مسارات عمل ذكية ومترابطة. تصمم أكسيروفا حلول الأتمتة وتطورها وتربطها لمساعدة الأعمال على تقليل العمل اليدوي وتحسين الكفاءة التشغيلية والنمو بذكاء.")}</p><div className="auto-actions"><a className="auto-button" href="#automation-solutions">{t("Explore Automation Solutions", "استكشف حلول الأتمتة")}<span aria-hidden="true">↗</span></a><Link className="auto-button auto-button-secondary" to={consultation}>{t("Book a Free Consultation", "احجز استشارة مجانية")}</Link></div><div className="auto-hero-foot"><span><AutoIcon name="flow" />{t("Connect existing platforms", "اربط منصاتك الحالية")}</span><span><AutoIcon name="code" />{t("Build custom solutions", "طوّر حلولاً مخصصة")}</span></div></div><HeroWorkflow t={t} /></div></section>

    <section className="auto-section shell" id="automation-solutions" aria-labelledby="auto-solutions-title"><Heading label={t("01 / WHAT WE AUTOMATE", "01 / ما الذي نؤتمته")} title={t("Less repetitive work. More room to move.", "عمل متكرر أقل. ومساحة أكبر للتقدم.")} id="auto-solutions-title">{t("Explore a business process to see the problem, the workflow and the benefit to work towards.", "استكشف إحدى العمليات للتعرف على المشكلة ومسار العمل والفائدة المستهدفة.")}</Heading><div className="auto-solutions-grid">{automationAreas.map((area, i) => <details className="auto-solution" key={area.title[0]}><summary><span className="auto-solution-top"><AutoIcon name={area.icon} /><small>{String(i + 1).padStart(2, "0")}</small></span><h3>{pick(area.title)}</h3><p>{pick(area.benefit)}</p><span className="auto-expand">{t("Explore workflow", "استكشف المسار")}<span aria-hidden="true">＋</span></span></summary><div className="auto-solution-content"><dl><dt>{t("The business problem", "مشكلة العمل")}</dt><dd>{pick(area.problem)}</dd><dt>{t("What gets automated", "ما الذي تتم أتمتته")}</dt><dd>{pick(area.action)}</dd><dt>{t("How it flows", "كيف يسير العمل")}</dt><dd className="auto-mini-flow">{pick(area.flow)}</dd></dl></div></details>)}</div><p className="auto-section-note">{t("Examples describe potential scope. Outcomes depend on the process, data quality and agreed implementation.", "تصف الأمثلة نطاقاً محتملاً. تعتمد النتائج على العملية وجودة البيانات والتنفيذ المتفق عليه.")}</p></section>

    <section className="auto-section auto-lifecycle-section" id="automation-lifecycle" aria-labelledby="auto-lifecycle-title"><div className="shell"><Heading label={t("02 / THE COMPLETE LIFECYCLE", "02 / دورة العمل الكاملة")} title={t("From the first question to the next improvement.", "من السؤال الأول إلى التحسين التالي.")} id="auto-lifecycle-title">{t("Eight connected stages. Select a stage to see what happens and what you leave with.", "ثماني مراحل مترابطة. اختر مرحلة للتعرف على خطواتها ومخرجاتها.")}</Heading><Lifecycle t={t} pick={pick} /></div></section>

    <section className="auto-section shell" id="automation-workflows" aria-labelledby="auto-demo-title"><Heading label={t("03 / HOW AUTOMATION WORKS", "03 / كيف تعمل الأتمتة")} title={t("Follow the work, one connection at a time.", "تتبّع العمل، خطوة مترابطة تلو الأخرى.")} id="auto-demo-title">{t("Choose an example, run the sequence or select a step. See where AI helps, where rules apply and where people decide.", "اختر مثالاً وشغّل تسلسله أو حدد خطوة. شاهد دور الذكاء الاصطناعي والقواعد ومواضع القرار البشري.")}</Heading><WorkflowDemo key={lang} t={t} pick={pick} /></section>

    <section className="auto-section auto-integrations-section" id="automation-integrations" aria-labelledby="auto-integrations-title"><div className="shell"><Heading label={t("04 / TECHNOLOGIES & INTEGRATIONS", "04 / التقنيات والتكاملات")} title={t("Your tools. A connected workflow.", "أدواتك. ومسار عمل مترابط.")} id="auto-integrations-title">{t("We assess the right connections for your process. The tools below are integration options to evaluate, not a claim of existing live connections or vendor partnership.", "نقيّم الروابط المناسبة لعملياتك. الأدوات أدناه خيارات للتقييم وليست ادعاءً باتصالات فعلية قائمة أو شراكات مع المزوّدين.")}</Heading><div className="auto-integration-route" aria-label={t("Integration architecture", "بنية التكامل")}><span><AutoIcon name="document" />{t("Business event", "حدث أعمال")}</span><i aria-hidden="true">→</i><strong><AutoIcon name="flow" />{t("Workflow + AI + checks", "مسار + ذكاء + تحقق")}</strong><i aria-hidden="true">→</i><span><AutoIcon name="layers" />{t("Approved system action", "إجراء نظام معتمد")}</span></div><div className="auto-integration-grid">{integrationGroups.map(group => <article key={group.title[0]}><h3>{pick(group.title)}</h3><ul>{group.tools.map(tool => <li key={tool} dir="auto">{tool}</li>)}</ul><p>{pick(group.note)}</p></article>)}</div></div></section>

    <section className="auto-section shell" aria-labelledby="auto-industries-title"><Heading label={t("05 / INDUSTRY SOLUTIONS", "05 / حلول القطاعات")} title={t("Built around the way your industry works.", "حلول تنطلق من طريقة عمل قطاعك.")} id="auto-industries-title">{t("Practical starting points to explore during discovery.", "نقاط بداية عملية نناقشها خلال مرحلة الاكتشاف.")}</Heading><div className="auto-industry-grid">{automationIndustries.map(industry => <article key={industry.title[0]}><AutoIcon name={industry.icon} /><div><h3>{pick(industry.title)}</h3><p>{pick(industry.example)}</p></div></article>)}</div></section>

    <section className="auto-section auto-comparison-section" aria-labelledby="auto-comparison-title"><div className="shell"><Heading label={t("06 / RULES MEET INTELLIGENCE", "06 / القواعد تلتقي بالذكاء")} title={t("Use rules for certainty. AI for interpretation.", "قواعد للمهام المحددة. وذكاء لفهم المدخلات.")} id="auto-comparison-title" /><div className="auto-comparison"><article><AutoIcon name="flow" /><h3>{t("Traditional automation", "الأتمتة التقليدية")}</h3><ul>{[["Rule-based workflows", "مسارات قائمة على القواعد"],["Fixed conditions", "شروط ثابتة"],["Structured input", "مدخلات منظمة"],["Predictable repetitive tasks", "مهام متكررة قابلة للتوقع"]].map(pair => <li key={pair[0]}><AutoIcon name="check" />{pick(pair)}</li>)}</ul></article><article><AutoIcon name="spark" /><h3>{t("AI-powered automation", "الأتمتة المدعومة بالذكاء الاصطناعي")}</h3><ul>{[["AI-assisted decision-making", "دعم اتخاذ القرار"],["Natural language understanding", "فهم اللغة الطبيعية"],["Document and data interpretation", "تفسير المستندات والبيانات"],["Intelligent classification", "تصنيف ذكي"],["Flexible workflows with human approval where needed", "مسارات مرنة مع موافقة بشرية عند الحاجة"]].map(pair => <li key={pair[0]}><AutoIcon name="check" />{pick(pair)}</li>)}</ul></article></div><p className="auto-together"><AutoIcon name="layers" />{t("Stronger together: AI interprets varied inputs, business rules check the result, and people approve consequential actions.", "معاً لأداء أفضل: يفهم الذكاء الاصطناعي المدخلات المتنوعة، وتتحقق القواعد من النتيجة، ويعتمد الأشخاص الإجراءات المؤثرة.")}</p></div></section>

    <section className="auto-section shell auto-why" aria-labelledby="auto-why-title"><div><Heading label={t("07 / WHY AXIROVA", "07 / لماذا أكسيروفا")} title={t("We can build the system. And connect the rest.", "نبني النظام. ونربط ما حوله.")} id="auto-why-title">{t("Connect existing platforms or develop the custom software your workflow needs. Define development, quality assurance and ongoing support in one agreed scope.", "اربط منصاتك الحالية أو طوّر البرنامج المخصص الذي يحتاجه مسارك. حدد التطوير وضمان الجودة والدعم المستمر ضمن نطاق متفق عليه.")}</Heading><Link className="auto-text-link" to={contact}>{t("Discuss your process", "ناقش عملياتك")} <span aria-hidden="true">↗</span></Link></div><ul className="auto-capabilities">{capabilities.map(([en, ar, href]) => <li key={en}>{href.startsWith("#") ? <a href={href}><span>{t(en, ar)}</span><AutoIcon name="check" /></a> : <Link to={href}><span>{t(en, ar)}</span><AutoIcon name="check" /></Link>}</li>)}</ul></section>

    <section className="auto-section shell"><Heading label={t("PRACTICAL QUESTIONS", "أسئلة عملية")} title={t("Before your first workflow", "قبل أول مسار عمل")} /><div className="faqs">{automationFaq[lang].map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
    <section className="auto-final shell"><span className="auto-eyebrow">{t("YOUR NEXT STEP", "خطوتك التالية")}</span><h2>{t("Ready to Automate Your Business?", "هل أنت مستعد لأتمتة أعمالك؟")}</h2><p>{t("Let's identify the processes slowing your business down and build intelligent automation workflows that move your business forward.", "لنحدد العمليات التي تبطئ أعمالك ونبني مسارات أتمتة ذكية تدفعها إلى الأمام.")}</p><div className="auto-actions"><Link className="auto-button" to={consultation}>{t("Book a Free Consultation", "احجز استشارة مجانية")}<span aria-hidden="true">↗</span></Link><Link className="auto-button auto-button-secondary" to={`${contact}&source=automation-final`}>{t("Discuss Your Automation Project", "ناقش مشروع الأتمتة")}</Link></div></section>
  </div>;
}
