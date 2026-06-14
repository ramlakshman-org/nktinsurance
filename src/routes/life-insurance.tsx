import { createFileRoute, Link } from "@tanstack/react-router";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { ShieldCheck, CheckCircle2, BadgeCheck, TrendingUp, FileText, ArrowRight } from "lucide-react";
import { FaqAccordion } from "../components/FaqAccordion";
import { CtaBanner } from "../components/CtaBanner";

// Import custom life insurance section image
import lifeSectionImg from "../assets/images/life_insurance_section.png";
import lifeSectionWebp from "../assets/images/life_insurance_section.webp";
import lifeSectionWebp2x from "../assets/images/life_insurance_section@2x.webp";

const TITLE = "Life Insurance Plans — LIC & Private | NKT Insurance Solutions";
const DESC = "Term life, endowment, ULIPs, child plans — compared honestly from LIC and top private insurers. Free consultation from a certified LIC advisor.";

export const Route = createFileRoute("/life-insurance")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
    ],
    links: [{ rel: "canonical", href: "/life-insurance" }],
  }),
  component: LifeInsurancePage,
});

const PLAN_TYPES = [
  { name: "Term Life Insurance", icon: <ShieldCheck size={18} />, body: "Pure protection. High sum assured (₹1Cr+) at low premiums. Best for income replacement for dependants.", tag: "Best Value", features: ["₹1Cr cover from ~₹500/month", "Death benefit only (no maturity)", "Claim tax-free under 10(10D)", "Add critical illness rider"] },
  { name: "Endowment Plans", icon: <TrendingUp size={18} />, body: "Protection + savings. A portion of your premium grows as a savings corpus returned at maturity.", tag: "LIC Specialty", features: ["Life cover + guaranteed returns", "Bonus additions each year", "Tax benefit 80C + 10(10D)", "Good for conservative investors"] },
  { name: "Money-Back Plans", icon: <BadgeCheck size={18} />, body: "Periodic payouts during the policy term — useful for planned expenses like children's education.", tag: "Liquidity Friendly", features: ["Periodic survival benefits every 5 yrs", "Full bonus at maturity", "Life cover throughout the term", "Popular LIC Jeevan Umang"] },
  { name: "ULIPs", icon: <TrendingUp size={18} />, body: "Market-linked investment + life cover. Higher risk and return, suited for long-term wealth creation.", tag: "Market-Linked", features: ["Premium split: insurance + investment", "Fund switch flexibility", "Tax benefit 80C", "5-year lock-in period"] },
  { name: "Child Plans", icon: <ShieldCheck size={18} />, body: "Dedicated plans to fund your child's education and marriage — even if something happens to you.", tag: "Future Planning", features: ["Premium waiver on parent's death", "Payout at child's education milestones", "Starts paying from age 18–25", "LIC Jeevan Tarun & New Children's Plan"] },
  { name: "Pension / Retirement", icon: <BadgeCheck size={18} />, body: "Build a retirement corpus with guaranteed annuity. Plan your income after 60 with LIC Jeevan Shanti.", tag: "Retirement", features: ["Immediate or deferred annuity", "Guaranteed lifetime income", "Joint life with spouse option", "LIC + private pension plans"] },
];

const COMPARE_ROWS = [
  { feature: "Primary purpose", term: "Income replacement", endowment: "Savings + protection", ulip: "Wealth creation" },
  { feature: "Sum assured", term: "₹50L–₹10Cr", endowment: "₹5L–₹50L", ulip: "₹5L–₹50L" },
  { feature: "Premium (₹50L cover, age 30)", term: "~₹500–700/mo", endowment: "~₹4,000–6,000/mo", ulip: "~₹5,000+/mo" },
  { feature: "Returns", term: "None (pure protection)", endowment: "4–6% (guaranteed)", ulip: "8–14% (market-linked)" },
  { feature: "Maturity benefit", term: "None", endowment: "Yes", ulip: "Yes (fund value)" },
  { feature: "80C tax benefit", term: "Yes", endowment: "Yes", ulip: "Yes" },
  { feature: "Recommended for", term: "Most families", endowment: "Conservative savers", ulip: "Long-term investors" },
];

const FAQ = [
  { q: "How much term insurance cover do I need?", a: "A common formula is 10–15× your annual income, plus outstanding loans (home, car, personal). For example, if you earn ₹10L/year with a ₹30L home loan, you'd want ₹1.3–1.8Cr of cover. We calculate this precisely based on your situation." },
  { q: "Term or endowment — which is better?", a: "For pure protection, term wins every time — same cover at 5–10× lower premiums. Endowment is better if you want a forced savings component and guaranteed returns. Most financial advisors recommend term + separate investments over endowment for disciplined investors." },
  { q: "At what age should I buy life insurance?", a: "The earlier the better — premiums are lowest in your 20s and early 30s. Waiting until 40 can double or triple your premium for the same cover. If you have dependants, buy today." },
  { q: "Is LIC better than private life insurance?", a: "LIC has an unmatched track record, government backing, and a 98.7% claim settlement ratio. Private insurers often offer competitive premiums for term plans and faster digital processing. We compare both and recommend based on your priority." },
  { q: "What is a nominee, and why does it matter?", a: "A nominee is the person who receives the death benefit if you pass away. Choosing the right nominee and updating it after major life events (marriage, children) is critical. We help you set this up correctly from day one." },
  { q: "Can I have multiple life insurance policies?", a: "Yes — there's no limit on the number of policies. You can supplement an existing LIC policy with a term plan from a private insurer. We'll check if your total cover is adequate relative to your income and liabilities." },
  { q: "What documents do I need to buy life insurance?", a: "Typically: identity proof (Aadhaar/PAN), age proof, income proof (salary slips or ITR), and a recent passport photo. Some plans require a medical checkup for higher sums assured above ₹50L." },
  { q: "Is the death benefit tax-free?", a: "Yes — death benefits received under life insurance are fully tax-free under Section 10(10D) of the Income Tax Act. Maturity proceeds are also tax-free if the annual premium is ≤10% of the sum assured." },
];

function LifeInsurancePage() {
  useScrollReveal();
  return (
    <>
      {/* Hero - Editorial */}
      <section aria-labelledby="life-h1" style={{ paddingBlock: "clamp(4rem, 8vw, 6rem) clamp(3rem, 6vw, 5rem)", background: "var(--color-bg)" }}>
        <div className="container">
          <nav style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.875rem", color: "var(--color-ink-3)", marginBottom: "2rem" }} aria-label="Breadcrumb">
            <Link to="/" style={{ color: "var(--color-ink-3)", textDecoration: "none", transition: "color 160ms" }} onMouseOver={(e) => e.currentTarget.style.color = "var(--color-accent)"} onMouseOut={(e) => e.currentTarget.style.color = "var(--color-ink-3)"}>Home</Link>
            <span aria-hidden="true">›</span>
            <Link to="/services" style={{ color: "var(--color-ink-3)", textDecoration: "none", transition: "color 160ms" }} onMouseOver={(e) => e.currentTarget.style.color = "var(--color-accent)"} onMouseOut={(e) => e.currentTarget.style.color = "var(--color-ink-3)"}>Insurance</Link>
            <span aria-hidden="true">›</span>
            <span style={{ color: "var(--color-ink)" }}>Life Insurance</span>
          </nav>

          <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "clamp(3rem, 6vw, 5rem)", alignItems: "center" }}>
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "0.875rem", fontWeight: 600, color: "var(--color-accent)", marginBottom: "1.5rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                <ShieldCheck size={16} aria-hidden="true" />
                Life Insurance
              </div>
              <h1 id="life-h1" style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", lineHeight: "1.1", marginBottom: "1.5rem", fontFamily: "var(--font-display)" }}>
                Protect your family's future with life insurance
              </h1>
              <p style={{ fontSize: "1.125rem", color: "var(--color-ink-2)", marginBottom: "2.5rem", lineHeight: 1.75, maxWidth: "52ch" }}>
                A term plan can give your family ₹1 Crore of protection for less than ₹20 per day. 
                We compare LIC and leading private insurers to help you choose with complete confidence.
              </p>
              <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                <Link to="/contact" className="btn btn-primary">Get Free Quote</Link>
                <a href="#life-plans" className="btn btn-outline">Explore Plans</a>
              </div>
            </div>
            
            <div style={{ borderRadius: "12px", overflow: "hidden", border: "1px solid var(--color-border)", background: "var(--color-surface)", aspectRatio: "1/1" }}>
              <picture>
                <source srcSet={`${lifeSectionWebp} 640w, ${lifeSectionWebp2x} 1280w`} sizes="(max-width: 768px) 100vw, 50vw" type="image/webp" />
                <img
                  src={lifeSectionImg}
                  alt="Life Insurance"
                  decoding="async"
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              </picture>
            </div>
          </div>
        </div>
      </section>

      {/* Stats - Clean */}
      <section className="deco deco-circle deco-pos-tr" style={{ paddingBlock: "clamp(3rem, 6vw, 5rem)", background: "var(--color-surface)", borderTop: "1px solid var(--color-border)", borderBottom: "1px solid var(--color-border)" }} aria-label="Key statistics">
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "clamp(2rem, 4vw, 3rem)" }}>
            {[
              { num: "₹1Cr+", label: "Cover from ~₹500/month" },
              { num: "98.7%", label: "LIC claim settlement ratio" },
              { num: "80C", label: "Tax deduction on premium" },
              { num: "10(10D)", label: "Tax-free death benefit" },
            ].map(({ num, label }) => (
              <div key={label} style={{ textAlign: "center" }}>
                <div style={{ fontSize: "clamp(2rem, 3vw, 2.5rem)", fontWeight: 600, color: "var(--color-accent)", fontFamily: "var(--font-display)", marginBottom: "8px", lineHeight: 1 }}>{num}</div>
                <div style={{ fontSize: "0.875rem", color: "var(--color-ink-3)", lineHeight: 1.4 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Section - Editorial */}
      <section id="life-plans" className="deco deco-diamond deco-pos-bl" style={{ paddingBlock: "clamp(5rem, 10vw, 8rem)", background: "var(--color-bg)" }}>
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ maxWidth: "42ch", marginBottom: "clamp(3rem, 6vw, 5rem)" }}>
            <h2 style={{ marginBottom: "1rem" }}>Why every family needs life insurance</h2>
            <p style={{ fontSize: "1.0625rem", color: "var(--color-ink-2)", lineHeight: 1.75 }}>
              Life insurance isn't about death—it's about ensuring your family's financial security 
              regardless of what happens to you.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "clamp(2rem, 4vw, 3rem)" }}>
            {[
              { icon: <ShieldCheck size={20} />, title: "Income replacement", body: "If you're the primary earner, life insurance replaces your income so your family maintains their standard of living." },
              { icon: <BadgeCheck size={20} />, title: "Loan repayment", body: "Outstanding home, car, or personal loans become a family's burden. A term plan clears these at claim." },
              { icon: <TrendingUp size={20} />, title: "Child's education", body: "Education costs are rising 10% annually. Child plans ensure education funds are available regardless of your health." },
              { icon: <FileText size={20} />, title: "Tax efficiency", body: "Premiums qualify for 80C deduction (up to ₹1.5L/year) and the death benefit is fully tax-free under 10(10D)." },
            ].map(({ icon, title, body }) => (
              <div key={title} style={{ padding: "clamp(1.5rem, 3vw, 2rem)", background: "var(--color-surface)", border: "1px solid var(--color-border)", borderRadius: "12px" }}>
                <div style={{ width: "44px", height: "44px", borderRadius: "50%", background: "var(--color-accent-bg)", color: "var(--color-accent)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1rem" }} aria-hidden="true">{icon}</div>
                <h3 style={{ fontSize: "1.125rem", marginBottom: "0.5rem" }}>{title}</h3>
                <p style={{ fontSize: "0.9375rem", color: "var(--color-ink-2)", lineHeight: 1.7 }}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Plan types - Editorial Grid */}
      <section id="plan-types" aria-labelledby="plan-types-heading" className="deco deco-dots deco-pos-tr" style={{ paddingBlock: "clamp(5rem, 10vw, 8rem)", background: "var(--color-surface)" }}>
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ maxWidth: "42ch", marginBottom: "clamp(3rem, 6vw, 5rem)" }}>
            <h2 id="plan-types-heading" style={{ marginBottom: "1rem" }}>Types of life insurance plans</h2>
            <p style={{ fontSize: "1.0625rem", color: "var(--color-ink-2)", lineHeight: 1.75 }}>
              Each type serves a different goal. We help you pick the right one—or combine them for comprehensive coverage.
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

      {/* Compare table - Editorial */}
      <section aria-labelledby="compare-heading" className="deco deco-ring deco-pos-bl" style={{ paddingBlock: "clamp(5rem, 10vw, 8rem)", background: "var(--color-bg)" }}>
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ maxWidth: "42ch", marginBottom: "clamp(3rem, 6vw, 5rem)" }}>
            <h2 id="compare-heading" style={{ marginBottom: "1rem" }}>Term vs Endowment vs ULIP</h2>
            <p style={{ fontSize: "1.0625rem", color: "var(--color-ink-2)", lineHeight: 1.75 }}>
              The most common question we get. Here's the honest comparison to help you decide.
            </p>
          </div>
          <div style={{ overflow: "auto", borderRadius: "12px", border: "1px solid var(--color-border)", background: "var(--color-white)" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.9375rem" }}>
              <thead>
                <tr style={{ background: "var(--color-surface)", borderBottom: "2px solid var(--color-border)" }}>
                  <th style={{ padding: "1.25rem 1.5rem", textAlign: "left", fontWeight: 600, color: "var(--color-ink)", whiteSpace: "nowrap", minWidth: "180px" }}>Feature</th>
                  <th style={{ padding: "1.25rem 1.5rem", textAlign: "left", fontWeight: 600, color: "var(--color-ink)", whiteSpace: "nowrap" }}>Term Life</th>
                  <th style={{ padding: "1.25rem 1.5rem", textAlign: "left", fontWeight: 600, color: "var(--color-ink)", whiteSpace: "nowrap" }}>Endowment</th>
                  <th style={{ padding: "1.25rem 1.5rem", textAlign: "left", fontWeight: 600, color: "var(--color-ink)", whiteSpace: "nowrap" }}>ULIP</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE_ROWS.map((row, i) => (
                  <tr key={row.feature} style={{ background: i % 2 === 1 ? "var(--color-surface)" : "transparent", borderBottom: "1px solid var(--color-border)" }}>
                    <td style={{ padding: "1.25rem 1.5rem", fontWeight: 600, color: "var(--color-ink)" }}>{row.feature}</td>
                    <td style={{ padding: "1.25rem 1.5rem", color: "var(--color-ink-2)" }}>{row.term}</td>
                    <td style={{ padding: "1.25rem 1.5rem", color: "var(--color-ink-2)" }}>{row.endowment}</td>
                    <td style={{ padding: "1.25rem 1.5rem", color: "var(--color-ink-2)" }}>{row.ulip}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Testimonial - Editorial */}
      <section aria-label="Client testimonial" style={{ paddingBlock: "clamp(5rem, 10vw, 8rem)", background: "var(--color-surface)" }}>
        <div className="container" style={{ maxWidth: "900px" }}>
          <div style={{ background: "var(--color-white)", border: "1px solid var(--color-border)", borderRadius: "16px", padding: "clamp(2.5rem, 5vw, 4rem)", display: "grid", gridTemplateColumns: "auto 1fr", gap: "clamp(2rem, 4vw, 3rem)", alignItems: "center" }}>
            <div style={{ fontFamily: "var(--font-display)", fontSize: "clamp(4rem, 8vw, 6rem)", lineHeight: 1, color: "var(--color-accent)", opacity: 0.2, userSelect: "none" }} aria-hidden="true">"</div>
            <div>
              <blockquote style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.125rem, 2vw, 1.25rem)", lineHeight: 1.6, color: "var(--color-ink)", fontStyle: "italic", marginBottom: "1.5rem", margin: 0 }}>
                NKT explained the difference between term and endowment in plain Hindi. I took a ₹1Cr term plan at ₹650/month—the best financial decision I've made. They even helped update my nominee details after my daughter was born.
              </blockquote>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginTop: "1.5rem" }}>
                <div style={{ width: "48px", height: "48px", borderRadius: "50%", background: "var(--color-accent)", color: "var(--color-white)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.125rem", fontWeight: 600, flexShrink: 0 }} role="img" aria-label="Ravi S">R</div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: "0.9375rem", color: "var(--color-ink)" }}>Ravi S.</div>
                  <div style={{ fontSize: "0.8125rem", color: "var(--color-ink-3)" }}>LIC Term Plan · ₹1Cr Cover · Pune</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FaqAccordion items={FAQ} heading="Life insurance questions answered" subtext="Everything you need to know before buying a life insurance plan." />
      <CtaBanner heading="Ready to secure your family's future?" sub="Get a free quote comparison across LIC and top private insurers. No obligation, no pressure." />
    </>
  );
}
