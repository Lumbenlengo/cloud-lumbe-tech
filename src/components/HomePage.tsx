import Link from "next/link";
import Image from "next/image";
import { HOME, SERVICE_META, SERVICES, servicePath, type Lang, type HomeCopy } from "@/lib/content";
import { ContactLink, SiteFooter, SiteHeader } from "@/components/SiteChrome";

function snapshotMailto(copy: HomeCopy) {
  const body = [copy.snapshot.emailGreeting, "", copy.snapshot.companyLabel + ":", copy.snapshot.periodLabel + ":", "", copy.snapshot.emailThanks].join("\n");
  return "mailto:contact@lumbetech.com?subject=" + encodeURIComponent(copy.snapshot.emailSubject) + "&body=" + encodeURIComponent(body);
}

export default function HomePage({ lang }: { lang: Lang }) {
  const copy = HOME[lang];
  const snapshotHref = snapshotMailto(copy);
  const renderServiceCard = (item: (typeof SERVICE_META)[number], priority: boolean) => {
    const service = SERVICES[lang][item.slug];
    return (
      <article className={priority ? "service-card service-card-priority" : "service-card service-card-secondary"} key={item.slug}>
        <div className="service-card-top">
          <span className="service-icon" aria-hidden="true"><Image src={item.icon} alt="" width={48} height={48} unoptimized /></span>
          <span className="service-number">{item.number}</span>
        </div>
        <p className="service-kicker">{service.kicker}</p><h3>{service.title}</h3>
        <p className="service-description">{service.card}</p>
        {priority && (
          <div className="service-aws-icons" aria-label="AWS services used">
            {item.tools.map((tool) => <span className="service-aws-icon" key={tool.name} title={tool.name}><Image src={tool.src} alt={tool.name} width={28} height={28} unoptimized /></span>)}
          </div>
        )}
        <Link className="button button-outline button-small service-button" href={servicePath(lang,item.slug)}>{copy.cardCta}<span aria-hidden="true"> ↗</span></Link>
      </article>
    );
  };
  return (
    <div lang={lang} className="site-shell">
      <SiteHeader lang={lang} />
      <main id="top">
        <section className="hero-section">
          <div className="hero-glow hero-glow-one" aria-hidden="true" /><div className="hero-glow hero-glow-two" aria-hidden="true" />
          <div className="wrap hero-layout">
            <div className="hero-copy">
              <p className="eyebrow"><span className="status-dot" />{copy.eyebrow}</p>
              <h1>{copy.heroTitle}</h1><p className="hero-lede">{copy.heroText}</p>
              <div className="hero-buttons"><a className="button button-primary" href={snapshotHref}>{copy.primaryCta}<span aria-hidden="true"> ↗</span></a></div>
              <p className="hero-note"><span aria-hidden="true">✓</span>{copy.heroNote}</p>
              <p className="hero-availability">{copy.heroAvailability}</p>
            </div>
            <div className="hero-visual" role="img" aria-label="Illustration of a connected AWS cloud environment">
              <div className="visual-topline"><span>YOUR AWS ENVIRONMENT</span><span className="live-indicator">● {lang==="pt"?"VISÃO CLARA":lang==="fr"?"VUE CLAIRE":lang==="es"?"VISIÓN CLARA":"CLEAR VIEW"}</span></div>
              <div className="cloud-diagram"><div className="cloud-orbit orbit-a" /><div className="cloud-orbit orbit-b" />
                <div className="cloud-core"><span className="cloud-symbol">☁</span><strong>AWS</strong><small>BUILT AROUND YOUR BUSINESS</small></div>
                <div className="node node-security"><b>01</b><span>{lang==="pt"?"Segurança":lang==="fr"?"Sécurité":lang==="es"?"Seguridad":"Security"}</span></div>
                <div className="node node-cost"><b>02</b><span>{lang==="pt"?"Custos":lang==="fr"?"Coûts":lang==="es"?"Costes":"Cost"}</span></div>
                <div className="node node-ops"><b>03</b><span>{lang==="pt"?"Operações":lang==="fr"?"Opérations":lang==="es"?"Operaciones":"Operations"}</span></div>
                <div className="node node-delivery"><b>04</b><span>{lang==="pt"?"Entrega":lang==="fr"?"Livraison":lang==="es"?"Entrega":"Delivery"}</span></div>
              </div>
              <div className="visual-footer"><span>SECURE</span><i /><span>OBSERVABLE</span><i /><span>READY TO GROW</span></div>
            </div>
          </div>
          <div className="hero-bottom-line"><div className="wrap"><span>{copy.trustTitle}</span><div>{copy.trustItems.map(item=><span className="trust-chip" key={item}>{item}</span>)}</div></div></div>
        </section>

        <section className="snapshot-section" id="free-snapshot">
          <div className="wrap snapshot-panel">
            <div className="snapshot-main"><p className="eyebrow">{copy.snapshot.eyebrow}</p><h2>{copy.snapshot.title}</h2><p>{copy.snapshot.intro}</p>
              <ul>{copy.snapshot.items.map(item=><li key={item}>{item}</li>)}</ul><p className="snapshot-delivery">{copy.snapshot.delivery}</p>
            </div>
            <aside className="snapshot-side"><h3>{copy.snapshot.startTitle}</h3><p>{copy.snapshot.startText}</p>
              <ul className="snapshot-email-details">
                <li>{copy.snapshot.companyLabel}</li>
                <li>{copy.snapshot.periodLabel}</li>
              </ul>
              <a className="button button-primary" href={snapshotHref}>{copy.snapshot.cta}<span aria-hidden="true"> ↗</span></a>
              <p className="snapshot-no-access">{copy.snapshot.noAccess}</p><p className="snapshot-next-step">{copy.snapshot.nextStep}</p>
            </aside>
          </div>
        </section>

        <section className="section wrap" id="services">
          <div className="section-heading"><div><p className="eyebrow">{copy.servicesEyebrow}</p><h2>{copy.servicesTitle}</h2></div><p className="section-intro">{copy.servicesIntro}</p></div>
          <p className="service-priority-label">{copy.priorityLabel}</p>
          <div className="priority-service-grid">{SERVICE_META.slice(0,2).map(item=>renderServiceCard(item,true))}</div>
          <div className="other-services-heading"><h3>{copy.otherServicesTitle}</h3><p>{copy.otherServicesIntro}</p></div>
          <div className="other-service-grid">{SERVICE_META.slice(2).map(item=>renderServiceCard(item,false))}</div>
        </section>

        <section className="outcomes-section" id="results"><div className="wrap section">
          <div className="section-heading section-heading-light"><div><p className="eyebrow">{copy.outcomesEyebrow}</p><h2>{copy.outcomesTitle}</h2></div></div>
          <div className="outcome-grid">{copy.outcomes.map((item,index)=><article className="outcome-item" key={item.title}><span className="outcome-index">0{index+1}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
        </div></section>

        <section className="section wrap" id="how-we-work"><div className="section-heading">
          <div><p className="eyebrow">{copy.processEyebrow}</p><h2>{copy.processTitle}</h2></div><p className="section-intro">{copy.processIntro}</p>
        </div><div className="process-grid">{copy.steps.map((step,index)=><article className="process-step" key={step.title}><span className="process-number">0{index+1}</span><div className="process-line" /><h3>{step.title}</h3><p>{step.text}</p></article>)}</div></section>

        <section className="proof-section" id="engineering"><div className="wrap section">
          <div className="section-heading"><div><p className="eyebrow">{copy.proofEyebrow}</p><h2>{copy.proofTitle}</h2></div><p className="section-intro">{copy.proofIntro}</p></div>
          <p className="proof-notice">{copy.proofNotice}</p>
          <div className="proof-grid">{copy.proof.map(item=><article className="proof-card" key={item.href}>
            <div className="proof-visual"><img className="proof-diagram" src={item.image} alt={item.imageAlt} loading="lazy" decoding="async" /></div>
            <div className="proof-copy"><p className="proof-tag">{item.tag}</p><h3>{item.title}</h3><p>{item.text}</p><a className="text-link" href={item.href} target="_blank" rel="noopener noreferrer">{item.link}<span aria-hidden="true"> ↗</span></a></div>
          </article>)}</div>
          <div className="video-walkthrough"><div className="video-placeholder" aria-label={copy.video.badge}>
            <img className="video-placeholder-diagram" src={copy.proof[1].image} alt="" aria-hidden="true" loading="lazy" decoding="async" />
            <span className="video-play-mark" aria-hidden="true">▶</span><span className="video-coming-soon">{copy.video.badge}</span>
          </div><div className="video-copy"><p className="eyebrow">{copy.video.eyebrow}</p><h3>{copy.video.title}</h3><p>{copy.video.text}</p>
            <a className="text-link" href={copy.proof[1].href} target="_blank" rel="noopener noreferrer">{copy.video.linkText}<span aria-hidden="true"> ↗</span></a>
          </div></div>
        </div></section>

        <section className="about-section" id="about"><div className="wrap about-layout section">
          <div className="about-photo-frame"><Image className="about-photo" src="/patricio-profile.webp" alt="Patricio Lumbe" width={390} height={488} unoptimized /></div>
          <div className="about-copy"><p className="eyebrow">{copy.aboutEyebrow}</p><h2>{copy.aboutTitle}</h2><p>{copy.aboutText}</p>
            <div className="credential-list">{copy.credentials.map(item=><span key={item}><b>✓</b>{item}</span>)}</div>
            <ul className="work-principles">{copy.workPrinciples.map(item=><li key={item}>{item}</li>)}</ul>
            <ContactLink lang={lang} label={copy.navCta} subject="Conversation with Patrício Lumbe" />
          </div>
        </div></section>

        <section className="section wrap faq-section" id="faq"><div className="section-heading"><div><p className="eyebrow">{copy.faqEyebrow}</p><h2>{copy.faqTitle}</h2></div></div>
          <div className="faq-list">{copy.faqs.map((faq,index)=><details className="faq-item" key={faq.q} open={index===0}><summary>{faq.q}<span aria-hidden="true">+</span></summary><p>{faq.a}</p></details>)}</div>
        </section>

        <section className="contact-section" id="contact"><div className="wrap contact-panel">
          <div><p className="eyebrow">{copy.contactEyebrow}</p><h2>{copy.contactTitle}</h2><p>{copy.contactText}</p><small>{copy.emailNote}</small></div>
          <a className="button button-primary" href={snapshotHref}>{copy.contactCta}<span aria-hidden="true"> ↗</span></a>
        </div></section>
      </main>
      <SiteFooter lang={lang} />
    </div>
  );
}