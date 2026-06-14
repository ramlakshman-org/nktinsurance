import { createFileRoute, Link } from "@tanstack/react-router";
import { useScrollReveal } from "../hooks/useScrollReveal";
import {
  ShieldCheck, Heart, Car, FileText, BadgeCheck, Award, Users,
  CheckCircle2, ArrowRight, Building2
} from "lucide-react";
import { FaqAccordion } from "../components/FaqAccordion";
import { CtaBanner } from "../components/CtaBanner";

const TITLE = "Insurance Plans — Life, Health & Motor | NKT Insurance Solutions";
const DESC = "Compare LIC and top-insurer plans for life, health, and motor coverage. Independent, IRDAI-licensed advice for Indian families — no pressure, just clarity.";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

const PARTNERS = [
  { name: "LIC of India", abbr: "LIC" },
  { name: "Star Health", abbr: "Star" },
  { name: "HDFC Ergo", abbr: "HDFC" },
  { name: "Bajaj Allianz", abbr: "Bajaj" },
  { name: "Tata AIG", abbr: "TATA" },
  { name: "ICICI Lombard", abbr: "ICICI" },
  { name: "New India", abbr: "NIA" },
  { name: "Care Health", abbr: "Care" },
];

const PLANS = [
  {
    icon: <ShieldCheck size={22} strokeWidth={1.5} />,
    name: "Life Insurance",
    body: "Protect your family's financial future. We compare LIC and top private term and endowment plans to find the right fit.",
    features: ["Term plans from ₹500/month", "LIC endowment & money-back", "Child education planning", "Tax savings under 80C"],
    href: "/life-insurance",
    featured: true,
    badge: "Most Popular",
  },
  {
    icon: <Heart size={22} strokeWidth={1.5} />,
    name: "Health Insurance",
    body: "Cashless hospitalisation across 7,000+ hospitals. Family floater, critical illness, and top-up plans.",
    features: ["Cashless at 7,000+ hospitals", "Family floater plans", "Critical illness cover", "Pre-existing conditions covered"],
    href: "/health-insurance",
    featured: false,
  },
  {
    icon: <Car size={22} strokeWidth={1.5} />,
    name: "Motor Insurance",
    body: "Car and two-wheeler insurance with genuine claim support — no call centre maze when you need help most.",
    features: ["Third-party & comprehensive", "Zero-depreciation add-on", "Roadside assistance", "Direct claim support"],
    href: "/motor-insurance",
    featured: false,
  },
];

const FAQ: { q: string; a: string }[] = [
  { q: "Which insurance should I buy first?", a: "For most Indian families, term life insurance comes first — it provides the highest cover at the lowest premium. Follow it with health insurance for your family, then motor if you own a vehicle. We'll help you prioritise based on your income, dependants, and existing cover." },
  { q: "How much life cover is enough?", a: "A standard rule of thumb is 10–15× your annual income. But the right number depends on your outstanding loans, number of dependants, their future expenses, and any existing assets. We calculate this for free in your first consultation." },
  { q: "LIC vs private insurers — which is better?", a: "LIC has unmatched government backing and claim settlement history. Private insurers often offer more features, faster digital processing, and competitive premiums for term plans. The right answer depends on your goal — we compare both honestly and show you the data." },
  { q: "What happens if I miss a premium payment?", a: "Most policies offer a 15–30 day grace period. After that, the policy lapses. We send you renewal reminders before the due date and help you revive lapsed policies without penalty in most cases." },
  { q: "Can I buy insurance online without an advisor?", a: "Yes — but an advisor is useful for comparing across insurers, understanding exclusions, and getting claim support. Our service is free to you; we're paid by the insurer. You get expert guidance at no extra cost." },
  { q: "How long does it take to get a policy issued?", a: "Term and health plans are typically issued in 24–72 hours online after document verification. Endowment or LIC plans may take 5–10 days. We walk you through the entire process." },
];

function ServicesPage() {
  useScrollReveal();
  return (
    <>
      {/* Page Hero */}
      <section className="page-hero" aria-labelledby="services-h1">
        <div className="container">
          <nav className="page-hero__breadcrumb" aria-label="Breadcrumb">
            <Link to="/" className="">Home</Link>
            <span className="page-hero__breadcrumb-sep" aria-hidden="true">›</span>
            <span className="page-hero__breadcrumb-current">Insurance Plans</span>
          </nav>
          <div className="page-hero__tag">
            <FileText size={13} aria-hidden="true" /> Plans &amp; Coverage
          </div>
          <h1 id="services-h1">Three pillars of protection,<br />compared honestly</h1>
          <p className="page-hero__lead">
            We're independent — not tied to any single insurer. Every recommendation
            is shortlisted from LIC and 8 top private insurers based on your family's
            actual situation, not our commission.
          </p>
          <div className="page-hero__ctas">
            <Link to="/contact" className="btn btn-primary" id="services-hero-cta">Get Free Advice</Link>
            <a href="#plans" className="btn btn-outline">See All Plans</a>
          </div>
        </div>
      </section>

      {/* Partner logos */}
      <div className="partners" aria-label="Insurance partners">
        <div className="container">
          <p className="partners__label">Insurer partners we work with</p>
          <div className="partners__grid">
            {PARTNERS.map((p) => (
              <span key={p.name} className="partners__logo" aria-label={p.name}>
                <Building2 size={13} aria-hidden="true" /> {p.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Plan Cards */}
      <section className="section deco deco-circle deco-pos-tr" id="plans" aria-labelledby="plans-heading">
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div className="section-hd">
            <h2 id="plans-heading">Choose your coverage</h2>
            <p>Each plan type solves a different problem. We help you understand what you need before you buy.</p>
          </div>
          <div className="plan-cards">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`plan-card${plan.featured ? " plan-card--featured" : ""}`}
              >
                {plan.featured && plan.badge && (
                  <span className="plan-card__badge">{plan.badge}</span>
                )}
                <div className="plan-card__icon" aria-hidden="true">{plan.icon}</div>
                <div className="plan-card__name">{plan.name}</div>
                <p className="plan-card__body">{plan.body}</p>
                <ul className="plan-card__features" aria-label={`${plan.name} features`}>
                  {plan.features.map((f) => (
                    <li key={f} className="plan-card__feature">
                      <CheckCircle2 size={13} aria-hidden="true" /> {f}
                    </li>
                  ))}
                </ul>
                <div className="plan-card__cta">
                  <Link to={plan.href as any} className="btn btn-primary btn-sm" id={`plan-cta-${plan.name.replace(/\s/g, "-").toLowerCase()}`}>
                    Explore {plan.name} <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why independent */}
      <section className="section section--tinted deco deco-diamond deco-pos-bl" aria-labelledby="why-independent">
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div className="section-hd">
            <h2 id="why-independent">Why an independent advisor?</h2>
            <p>Banks and insurer agents are paid to push one company's products. We compare all of them.</p>
          </div>
          <div className="info-grid">
            {[
              { icon: <Users size={18} />, title: "Unbiased comparisons", body: "We compare plans from LIC + 8 private insurers side by side. You see the full picture — premiums, exclusions, claim ratios." },
              { icon: <BadgeCheck size={18} />, title: "IRDAI licensed", body: "Fully licensed under IRDAI regulations. We're accountable to the regulator, not just our sales targets." },
              { icon: <Award size={18} />, title: "10+ years experience", body: "We've seen which plans pay claims easily and which ones create complications. That experience is yours, free." },
              { icon: <CheckCircle2 size={18} />, title: "Lifelong support", body: "We don't disappear after the sale. Renewals, claims, additions — we manage it all for the life of your policy." },
            ].map(({ icon, title, body }) => (
              <div className="info-card" key={title}>
                <div className="info-card__icon" aria-hidden="true">{icon}</div>
                <div className="info-card__title">{title}</div>
                <p className="info-card__body">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FaqAccordion
        items={FAQ}
        heading="Common insurance questions"
        subtext="Plain answers — no jargon, no sales pitch."
      />

      {/* CTA */}
      <CtaBanner
        heading="Not sure which plan is right for you?"
        sub="Book a free 30-minute consultation. We'll compare plans based on your actual situation."
      />
    </>
  );
}
