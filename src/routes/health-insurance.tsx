import { createFileRoute, Link } from "@tanstack/react-router";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { Heart, CheckCircle2, BadgeCheck, Hospital, FileText, Users, AlertCircle, ArrowRight } from "lucide-react";
import { FaqAccordion } from "../components/FaqAccordion";
import { CtaBanner } from "../components/CtaBanner";
import healthSectionImg from "../assets/images/health_insurance_section.png";
import healthSectionWebp from "../assets/images/health_insurance_section.webp";
import healthSectionWebp2x from "../assets/images/health_insurance_section@2x.webp";

const TITLE = "Health Insurance — Family Floater, Critical Illness | NKT Insurance Solutions";
const DESC = "Cashless health insurance for individuals, families, and seniors. Compare Star Health, HDFC Ergo, Care, and more. Free advice from a licensed IRDAI advisor.";

export const Route = createFileRoute("/health-insurance")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
    ],
    links: [{ rel: "canonical", href: "/health-insurance" }],
  }),
  component: HealthInsurancePage,
});

const PLAN_TYPES = [
  { name: "Individual Health Plan", icon: <Heart size={18} />, tag: "Single Cover", body: "Covers one person for hospitalisation, surgery, and medical expenses. Ideal for young singles or as a supplement to employer cover.", features: ["Hospitalisation + ICU cover", "Pre & post hospitalisation", "Day-care procedures", "Tax benefit 80D up to ₹25,000"] },
  { name: "Family Floater Plan", icon: <Users size={18} />, tag: "Most Popular", body: "One policy covers your entire family — spouse, children, and sometimes parents. Premium is lower than individual plans combined.", features: ["Single sum insured shared by family", "Covers self + spouse + 2 children", "Add parents separately", "₹5–25L cover range"] },
  { name: "Senior Citizen Plan", icon: <BadgeCheck size={18} />, tag: "60+ Years", body: "Designed for parents and seniors (60+). Higher premiums, but essential — senior citizens are not covered by most standard floater plans.", features: ["Entry age up to 80 years", "Covers pre-existing conditions", "Higher sum insured options", "80D deduction up to ₹50,000 for seniors"] },
  { name: "Critical Illness Cover", icon: <AlertCircle size={18} />, tag: "Lump-Sum", body: "Lump-sum payout on diagnosis of 30+ critical illnesses (cancer, heart attack, kidney failure). Use the payout for treatment, income replacement, or EMIs.", features: ["₹10L–₹1Cr lump-sum payout", "30–40 critical illness covered", "No hospital stay required to claim", "Covers cancer, heart, stroke, kidney"] },
  { name: "Top-Up & Super Top-Up", icon: <FileText size={18} />, tag: "Cost-Effective", body: "Affordable way to enhance your existing cover. Activates once your base plan is exhausted — cost-effective for high-value cover.", features: ["Supplements employer/existing cover", "Very low premium for ₹10–50L extra", "Super top-up: claims aggregate annually", "Ideal for IT employees with basic cover"] },
  { name: "Group / Corporate Health", icon: <Hospital size={18} />, tag: "Business", body: "Employer-provided cover for businesses and organisations. We advise on the right group plan for your team's needs and negotiate better terms.", features: ["Covers all employees & dependants", "Lower premiums due to group size", "Maternity cover often included", "Customisable sum insured"] },
];

const CASHLESS_STEPS = [
  { title: "Show your health card", body: "At admission, show your insurer's cashless health card or policy number to the hospital's insurance desk." },
  { title: "Pre-authorisation is sent", body: "The hospital sends a pre-authorisation request to your insurer. For planned procedures, this happens 3–4 days before admission." },
  { title: "Insurer approves", body: "The insurer approves the treatment amount — typically within 2–6 hours for emergencies and 24–48 hours for planned procedures." },
  { title: "Treatment proceeds", body: "Your treatment continues. The hospital and insurer communicate directly. You pay only non-covered items (cosmetic, consumables, etc.)." },
  { title: "Discharge clearance", body: "At discharge, the insurer settles the bill directly with the hospital. You sign the discharge summary and leave." },
];

const COVERED_NOT = [
  { covered: "Hospitalisation (>24 hrs)", notCovered: "OPD consultations (usually)" },
  { covered: "ICU and surgery charges", notCovered: "Dental treatment (unless accidental)" },
  { covered: "Pre & post hospitalisation (30/60 days)", notCovered: "Cosmetic/aesthetic procedures" },
  { covered: "Ambulance charges", notCovered: "Self-inflicted injuries" },
  { covered: "Organ donor expenses", notCovered: "Pregnancy (1st year usually excluded)" },
  { covered: "Day-care procedures", notCovered: "Non-allopathic treatment (some plans)" },
  { covered: "Ayush treatment (many plans)", notCovered: "Experimental treatment" },
];

const FAQ = [
  { q: "How much health insurance cover is enough?", a: "For a family of 4 in a metro city, ₹10–15L is the minimum recommended today. Medical inflation is running at 12–15% annually — a 5-day hospital stay in a private hospital can cost ₹3–8L. For families with senior parents, ₹25L+ is advisable." },
  { q: "Should I get a family floater or individual plans for each person?", a: "Family floater is more cost-effective for young families where all members are unlikely to claim in the same year. For senior parents, get separate senior citizen plans — adding them to your floater significantly increases premiums and may reduce cover." },
  { q: "What is waiting period for pre-existing conditions?", a: "Most standard health plans have a 2–4 year waiting period before pre-existing conditions (like diabetes, BP, thyroid) are covered. Some premium plans offer 1-year waiting period. We help you find plans with the shortest waiting period if you have pre-existing conditions." },
  { q: "Can I claim from multiple health insurance policies?", a: "Yes — if your claim exceeds one policy's limit, you can claim from a second policy for the remaining amount. This is called contribution. Each insurer pays proportionally to their policy's share." },
  { q: "What is no-claim bonus?", a: "If you don't make any claims during a policy year, many insurers increase your sum insured by 5–50% at no extra cost (no-claim bonus). After a few claim-free years, your ₹5L cover can grow to ₹7–10L." },
  { q: "Is AYUSH (Ayurveda, Yoga, Unani) treatment covered?", a: "Yes, most modern health plans now cover AYUSH treatment at government or government-recognised hospitals. Private Ayurveda or Naturopathy centres may not qualify. We check this in every plan we recommend." },
  { q: "What is the difference between cashless and reimbursement claims?", a: "Cashless: The insurer pays the hospital directly — you don't pay anything upfront (except non-covered items). Reimbursement: You pay the hospital and submit bills to the insurer for repayment. Cashless is more convenient. It's only available at network hospitals." },
  { q: "When should I port my health insurance?", a: "Port when: your current insurer raises premiums significantly, claim settlements are slow or disputed, or another insurer offers better cover at the same price. You retain your waiting period benefits when porting. We help you port without losing any accumulated benefits." },
];

function HealthInsurancePage() {
  useScrollReveal();
  return (
    <>
      {/* Hero - Editorial */}
      <section aria-labelledby="health-h1" style={{ paddingBlock: "clamp(4rem, 8vw, 6rem) clamp(3rem, 6vw, 5rem)", background: "var(--color-bg)" }}>
        <div className="container">
          <nav style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.875rem", color: "var(--color-ink-3)", marginBottom: "2rem" }} aria-label="Breadcrumb">
            <Link to="/" style={{ color: "var(--color-ink-3)", textDecoration: "none", transition: "color 160ms" }} onMouseOver={(e) => e.currentTarget.style.color = "var(--color-accent)"} onMouseOut={(e) => e.currentTarget.style.color = "var(--color-ink-3)"}>Home</Link>
            <span aria-hidden="true">›</span>
            <Link to="/services" style={{ color: "var(--color-ink-3)", textDecoration: "none", transition: "color 160ms" }} onMouseOver={(e) => e.currentTarget.style.color = "var(--color-accent)"} onMouseOut={(e) => e.currentTarget.style.color = "var(--color-ink-3)"}>Insurance</Link>
            <span aria-hidden="true">›</span>
            <span style={{ color: "var(--color-ink)" }}>Health Insurance</span>
          </nav>

          <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "clamp(3rem, 6vw, 5rem)", alignItems: "center" }}>
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "0.875rem", fontWeight: 600, color: "var(--color-accent)", marginBottom: "1.5rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                <Heart size={16} aria-hidden="true" />
                Health Insurance
              </div>
              <h1 id="health-h1" style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", lineHeight: "1.1", marginBottom: "1.5rem", fontFamily: "var(--font-display)" }}>
                Cashless hospitalisation for your whole family
              </h1>
              <p style={{ fontSize: "1.125rem", color: "var(--color-ink-2)", marginBottom: "2.5rem", lineHeight: 1.75, maxWidth: "52ch" }}>
                Medical inflation runs at 12–15% annually. A single hospital stay can cost ₹3–8L. 
                The right health insurance means zero out-of-pocket cost at 7,000+ network hospitals.
              </p>
              <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                <Link to="/contact" className="btn btn-primary">Get Free Quote</Link>
                <a href="#health-plans" className="btn btn-outline">Explore Plans</a>
              </div>
            </div>
            
            <div style={{ borderRadius: "12px", overflow: "hidden", border: "1px solid var(--color-border)", background: "var(--color-surface)", aspectRatio: "1/1" }}>
              <picture>
                <source srcSet={`${healthSectionWebp} 640w, ${healthSectionWebp2x} 1280w`} sizes="(max-width: 768px) 100vw, 50vw" type="image/webp" />
                <img
                  src={healthSectionImg}
                  alt="Health Insurance"
                  decoding="async"
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              </picture>
            </div>
          </div>
        </div>
      </section>

      {/* Stats - Clean */}
      <section className="deco deco-ring deco-pos-tl" style={{ paddingBlock: "clamp(3rem, 6vw, 5rem)", background: "var(--color-surface)", borderTop: "1px solid var(--color-border)", borderBottom: "1px solid var(--color-border)" }} aria-label="Key statistics">
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "clamp(2rem, 4vw, 3rem)" }}>
            {[
              { num: "7,000+", label: "Cashless network hospitals" },
              { num: "12–15%", label: "Annual medical inflation" },
              { num: "₹3–8L", label: "Average 5-day hospital stay" },
              { num: "80D", label: "Tax benefit on premium" },
            ].map(({ num, label }) => (
              <div key={label} style={{ textAlign: "center" }}>
                <div style={{ fontSize: "clamp(2rem, 3vw, 2.5rem)", fontWeight: 600, color: "var(--color-accent)", fontFamily: "var(--font-display)", marginBottom: "8px", lineHeight: 1 }}>{num}</div>
                <div style={{ fontSize: "0.875rem", color: "var(--color-ink-3)", lineHeight: 1.4 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Plan types - Editorial Grid */}
      <section id="health-plans" aria-labelledby="plan-types-heading" className="deco deco-dots deco-pos-tr" style={{ paddingBlock: "clamp(5rem, 10vw, 8rem)", background: "var(--color-bg)" }}>
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ maxWidth: "42ch", marginBottom: "clamp(3rem, 6vw, 5rem)" }}>
            <h2 id="plan-types-heading" style={{ marginBottom: "1rem" }}>Types of health insurance plans</h2>
            <p style={{ fontSize: "1.0625rem", color: "var(--color-ink-2)", lineHeight: 1.75 }}>
              The right plan depends on your age, family size, and existing coverage. We help you choose correctly.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "clamp(1.5rem, 3vw, 2rem)" }}>
            {PLAN_TYPES.map((p) => (
              <article 
                key={p.name} 
                style={{ 
                  background: "var(--color-white)", 
                  border: "1px solid var(--color-border)", 
                  borderRadius: "12px", 
                  padding: "clamp(1.5rem, 3vw, 2rem)", 
                  display: "flex", 
                  flexDirection: "column",
                  transition: "border-color 200ms, box-shadow 200ms"
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.borderColor = "var(--color-accent)";
                  e.currentTarget.style.boxShadow = "0 4px 24px rgba(0,0,0,0.04)";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.borderColor = "var(--color-border)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div style={{ width: "48px", height: "48px", borderRadius: "12px", background: "var(--color-accent-bg)", color: "var(--color-accent)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1rem" }} aria-hidden="true">
                  {p.icon}
                </div>
                <div style={{ display: "inline-block", fontSize: "0.6875rem", fontWeight: 700, color: "var(--color-accent)", background: "var(--color-accent-bg)", padding: "4px 10px", borderRadius: "6px", marginBottom: "1rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  {p.tag}
                </div>
                <h3 style={{ fontSize: "1.125rem", marginBottom: "0.75rem", fontFamily: "var(--font-display)", fontWeight: 600 }}>{p.name}</h3>
                <p style={{ fontSize: "0.9375rem", color: "var(--color-ink-2)", marginBottom: "1.25rem", lineHeight: 1.7 }}>{p.body}</p>
                <ul style={{ display: "flex", flexDirection: "column", gap: "10px", listStyle: "none", marginTop: "auto" }} aria-label={`${p.name} features`}>
                  {p.features.map((f) => (
                    <li key={f} style={{ display: "flex", alignItems: "flex-start", gap: "10px", fontSize: "0.875rem", color: "var(--color-ink-2)" }}>
                      <CheckCircle2 size={16} style={{ color: "var(--color-accent)", flexShrink: 0, marginTop: "2px" }} aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How cashless works & Coverage - Editorial 2-column */}
      <section aria-labelledby="cashless-heading" className="deco deco-diamond deco-pos-bl" style={{ paddingBlock: "clamp(5rem, 10vw, 8rem)", background: "var(--color-surface)" }}>
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(4rem, 8vw, 6rem)", alignItems: "start" }}>
            {/* Left: Cashless process */}
            <div>
              <div style={{ maxWidth: "42ch", marginBottom: "clamp(2rem, 4vw, 3rem)" }}>
                <h2 id="cashless-heading" style={{ marginBottom: "1rem" }}>How cashless hospitalisation works</h2>
                <p style={{ fontSize: "1.0625rem", color: "var(--color-ink-2)", lineHeight: 1.75 }}>
                  At a network hospital, you never open your wallet. Here's exactly how it works step by step.
                </p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "clamp(1.5rem, 3vw, 2rem)" }}>
                {CASHLESS_STEPS.map((step, i) => (
                  <div key={i} style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: "1.25rem", alignItems: "start" }}>
                    <div style={{ width: "44px", height: "44px", borderRadius: "50%", background: "var(--color-accent)", color: "var(--color-white)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.875rem", fontWeight: 600, flexShrink: 0 }} aria-label={`Step ${i + 1}`}>
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <div>
                      <h3 style={{ fontSize: "1rem", fontWeight: 600, marginBottom: "0.5rem", color: "var(--color-ink)" }}>{step.title}</h3>
                      <p style={{ fontSize: "0.9375rem", color: "var(--color-ink-2)", lineHeight: 1.7 }}>{step.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: What's covered table */}
            <div>
              <div style={{ maxWidth: "42ch", marginBottom: "clamp(2rem, 4vw, 3rem)" }}>
                <h2 style={{ marginBottom: "1rem" }}>What's covered—and what's not</h2>
                <p style={{ fontSize: "1.0625rem", color: "var(--color-ink-2)", lineHeight: 1.75 }}>
                  Most plans follow a similar pattern. Here's a quick reference.
                </p>
              </div>
              <div style={{ overflow: "auto", borderRadius: "12px", border: "1px solid var(--color-border)", background: "var(--color-white)" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.875rem" }}>
                  <thead>
                    <tr style={{ background: "var(--color-surface)", borderBottom: "2px solid var(--color-border)" }}>
                      <th style={{ padding: "1rem 1.25rem", textAlign: "left", fontWeight: 600, color: "var(--color-accent)" }}>✓ Covered</th>
                      <th style={{ padding: "1rem 1.25rem", textAlign: "left", fontWeight: 600, color: "var(--color-ink-3)" }}>✗ Not covered</th>
                    </tr>
                  </thead>
                  <tbody>
                    {COVERED_NOT.map((row, i) => (
                      <tr key={i} style={{ background: i % 2 === 1 ? "var(--color-surface)" : "transparent", borderBottom: "1px solid var(--color-border)" }}>
                        <td style={{ padding: "0.875rem 1.25rem", color: "var(--color-ink-2)" }}>{row.covered}</td>
                        <td style={{ padding: "0.875rem 1.25rem", color: "var(--color-ink-3)" }}>{row.notCovered}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial - Editorial */}
      <section aria-label="Client testimonial" className="deco deco-circle deco-circle--secondary deco-pos-br" style={{ paddingBlock: "clamp(5rem, 10vw, 8rem)", background: "var(--color-bg)" }}>
        <div className="container" style={{ maxWidth: "900px", position: "relative", zIndex: 1 }}>
          <div style={{ background: "var(--color-white)", border: "1px solid var(--color-border)", borderRadius: "16px", padding: "clamp(2.5rem, 5vw, 4rem)", display: "grid", gridTemplateColumns: "auto 1fr", gap: "clamp(2rem, 4vw, 3rem)", alignItems: "center" }}>
            <div style={{ fontFamily: "var(--font-display)", fontSize: "clamp(4rem, 8vw, 6rem)", lineHeight: 1, color: "var(--color-accent)", opacity: 0.2, userSelect: "none" }} aria-hidden="true">"</div>
            <div>
              <blockquote style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.125rem, 2vw, 1.25rem)", lineHeight: 1.6, color: "var(--color-ink)", fontStyle: "italic", marginBottom: "1.5rem", margin: 0 }}>
                My father needed a kidney procedure—₹4.8L. NKT had helped us take a family floater plan with a senior citizen rider the year before. The entire amount was settled cashless. I didn't pay a single rupee to the hospital.
              </blockquote>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginTop: "1.5rem" }}>
                <div style={{ width: "48px", height: "48px", borderRadius: "50%", background: "var(--color-accent)", color: "var(--color-white)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.125rem", fontWeight: 600, flexShrink: 0 }} role="img" aria-label="Priya M">P</div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: "0.9375rem", color: "var(--color-ink)" }}>Priya M.</div>
                  <div style={{ fontSize: "0.8125rem", color: "var(--color-ink-3)" }}>Family Floater + Senior Rider · ₹10L Cover · Delhi</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FaqAccordion items={FAQ} heading="Health insurance questions answered" subtext="Straightforward answers to India's most common health insurance questions." />
      <CtaBanner heading="Find the right health plan for your family" sub="We compare Star Health, HDFC Ergo, Care, Niva Bupa, and more—free, in one consultation." />
    </>
  );
}
