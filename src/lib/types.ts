export type Lang = "en" | "pt" | "fr" | "es";
export type ServiceSlug = "finops" | "security" | "migration" | "backup" | "monitoring" | "devops";
type FAQ = { q: string; a: string };
export type ServiceCopy = {
  title: string; card: string; kicker: string; intro: string; problemTitle: string; problem: string;
  solutionTitle: string; solution: string; benefits: string[]; includedTitle: string; included: string[];
  approachTitle: string; approach: string[]; faqs: FAQ[]; ctaTitle: string; ctaText: string; ctaLabel: string;
};
export type HomeCopy = {
  nav: string[]; navCta: string; eyebrow: string; heroTitle: string; heroText: string; primaryCta: string;
  secondaryCta?: string; heroNote: string; heroAvailability: string; trustTitle: string; trustItems: string[];
  servicesEyebrow: string; servicesTitle: string; servicesIntro: string; priorityLabel: string;
  otherServicesTitle: string; otherServicesIntro: string; cardCta: string;
  snapshot: {
    eyebrow: string; title: string; intro: string; items: string[]; delivery: string; noAccess: string;
    startTitle: string; startText: string; companyLabel: string; periodLabel: string; cta: string;
    nextStep: string; emailSubject: string; emailGreeting: string; emailThanks: string;
  };
  outcomesEyebrow: string; outcomesTitle: string; outcomes: {title:string;text:string}[];
  processEyebrow: string; processTitle: string; processIntro: string; steps: {title:string;text:string}[];
  proofEyebrow: string; proofTitle: string; proofIntro: string; proofNotice: string;
  proof: {title:string;text:string;tag:string;href:string;link:string;image:string;imageAlt:string}[];
  video: {eyebrow:string;title:string;text:string;badge:string;linkText:string};
  aboutEyebrow: string; aboutTitle: string; aboutText: string; credentials: string[]; workPrinciples: string[];
  faqEyebrow: string; faqTitle: string; faqs: FAQ[];
  contactEyebrow: string; contactTitle: string; contactText: string; contactCta: string; emailNote: string;
  footerLine: string; footerServices: string; footerCompany: string; footerContact: string; footerPrivacy: string;
  detailLabel: string; backHome: string; faqLabel: string;
};