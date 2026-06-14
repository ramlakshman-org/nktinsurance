import { createFileRoute, Link } from "@tanstack/react-router";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { Car, CheckCircle2, ShieldCheck, FileText, Wrench, Zap, ArrowRight } from "lucide-react";
import { FaqAccordion } from "../components/FaqAccordion";
import { CtaBanner } from "../components/CtaBanner";
import motorSectionImg from "../assets/images/motor_insurance_section.png";
import motorSectionWebp from "../assets/images/motor_insurance_section.webp";
import motorSectionWebp2x from "../assets/images/motor_insurance_section@2x.webp";

const TITLE = "Motor Insurance — Car & Bike | NKT Insurance Solutions";
const DESC = "Car and two-wheeler insurance with real claim support. Compare comprehensive, third-party, and zero-dep plans. Renew in 15 minutes with NKT.";

export const Route = createFileRoute("/motor-insurance")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
    ],
    links: [{ rel: "canonical", href: "/motor-insurance" }],
  }),
  component: MotorInsurancePage,
});

const COVERAGE_ROWS = [
  { feature: "Third-party injury/death liability", tp: "✓", comp: "✓", zeroDep: "✓" },
  { feature: "Third-party property damage", tp: "✓", comp: "✓", zeroDep: "✓" },
  { feature: "Own vehicle damage (accident)", tp: "✗", comp: "✓", zeroDep: "✓" },
  { feature: "Theft of vehicle", tp: "✗", comp: "✓", zeroDep: "✓" },
  { feature: "Natural calamity damage (flood, etc.)", tp: "✗", comp: "✓", zeroDep: "✓" },
  { feature: "Depreciation deducted at claim", tp: "N/A", comp: "Yes (10–50%)", zeroDep: "No — zero deduction" },
  { feature: "Personal accident cover (owner-driver)", tp: "✓ (₹15L)", comp: "✓ (₹15L)", zeroDep: "✓ (₹15L)" },
  { feature: "Annual premium (small car, example)", tp: "₹2,000–3,500", comp: "₹8,000–18,000", zeroDep: "₹10,000–22,000" },
];

const ADD_ONS = [
  { icon: <ShieldCheck size={18} />, tag: "Most Popular", name: "Zero Depreciation", body: "The most popular add-on. Ensures you get the full repair cost without any depreciation deduction — critical for new cars (first 3–5 years)." },
  { icon: <Wrench size={18} />, tag: "Essential", name: "Roadside Assistance", body: "24/7 support for breakdowns, flat tyres, fuel delivery, and towing. Invaluable on highways or late-night drives." },
  { icon: <Zap size={18} />, tag: "Recommended", name: "Engine Protection", body: "Covers engine damage due to water ingression (flooding) or oil leakage — both typically excluded from standard comprehensive plans." },
  { icon: <FileText size={18} />, tag: "New Cars", name: "Return to Invoice", body: "In case of total loss or theft, you get the original invoice value of the car — not the depreciated market value." },
  { icon: <Car size={18} />, tag: "Value Add", name: "Consumables Cover", body: "Standard plans exclude nuts, bolts, oil, filter replacement. This add-on covers them — saves ₹2,000–8,000 per repair." },
  { icon: <CheckCircle2 size={18} />, tag: "NCB Protection", name: "NCB Protection", body: "Your No-Claim Bonus (up to 50% discount) is protected even if you make one claim during the year." },
];

const CLAIM_STEPS = [
  { title: "Inform us and your insurer immediately", body: "Call NKT or your insurer's helpline within 24 hours of the accident. We'll guide you through the exact steps for your policy." },
  { title: "Do not move the vehicle", body: "For major accidents, don't move the vehicle until the surveyor arrives. Take photographs of the scene from multiple angles." },
  { title: "File an FIR if required", body: "For theft, third-party injury, or accidents involving another party, file a police FIR. This is mandatory for most claims." },
  { title: "Surveyor assessment", body: "The insurer sends a surveyor to assess damage. For cashless claims, take the vehicle to a network garage — the surveyor visits there." },
  { title: "Claim settlement", body: "For cashless repairs: the insurer pays the garage directly. For reimbursement claims: submit bills within 30 days for repayment." },
];

const FAQ = [
  { q: "Is motor insurance mandatory in India?", a: "Yes — third-party (TP) motor insurance is mandatory under the Motor Vehicles Act 1988. Driving without valid TP insurance can result in fines up to ₹2,000 and/or imprisonment. Comprehensive cover is optional but highly recommended." },
  { q: "What is IDV and how does it affect my premium?", a: "IDV (Insured Declared Value) is the current market value of your vehicle — it's the maximum amount you'd receive in a total loss claim. A higher IDV means higher premium but better protection. We help you set the right IDV — not too high (expensive) or too low (under-insured)." },
  { q: "What is No-Claim Bonus (NCB)?", a: "NCB is a discount on your renewal premium for every claim-free year. It starts at 20% in year 2 and goes up to 50% by year 6. A ₹15,000 premium can become ₹7,500 after 6 claim-free years. Your NCB is personal — it follows you when you switch insurers or buy a new car." },
  { q: "Should I buy zero depreciation cover?", a: "For cars less than 3–5 years old, yes — absolutely. Without zero-dep, your insurer deducts 10–50% from the repair bill for depreciation. On a ₹1L repair, that's ₹10,000–50,000 out of your pocket. The add-on typically costs ₹2,000–5,000 per year." },
  { q: "Can I transfer my NCB when I sell my car?", a: "Yes — NCB belongs to you, not the vehicle. When you sell your car, you can transfer your NCB discount to your new vehicle's policy. Request an NCB retention letter from your insurer before the sale." },
  { q: "What happens if I don't renew on time?", a: "If your motor insurance lapses, you lose your NCB discount and the vehicle must be physically inspected before a new policy is issued. You're also legally driving uninsured (for TP coverage) during the lapse period. We send renewal reminders 45, 30, and 15 days in advance." },
  { q: "How is the claim settled in an accident?", a: "For cashless: take the vehicle to a network garage. The insurer pays the garage directly. For reimbursement: get it repaired anywhere, submit bills to the insurer. We assist with both and follow up on your behalf." },
  { q: "Can I insure a bike and a car under the same policy?", a: "No — each vehicle needs its own separate motor insurance policy. However, we manage all your policies together, send consolidated renewal reminders, and ensure none of them lapse." },
];

function MotorInsurancePage() {
  useScrollReveal();
  return (
    <>
      {/* Hero - Editorial */}
      <section aria-labelledby="motor-h1" style={{ paddingBlock: "clamp(4rem, 8vw, 6rem) clamp(3rem, 6vw, 5rem)", background: "var(--color-bg)" }}>
        <div className="container">
          <nav style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.875rem", color: "var(--color-ink-3)", marginBottom: "2rem" }} aria-label="Breadcrumb">
            <Link to="/" style={{ color: "var(--color-ink-3)", textDecoration: "none", transition: "color 160ms" }} onMouseOver={(e) => e.currentTarget.style.color = "var(--color-accent)"} onMouseOut={(e) => e.currentTarget.style.color = "var(--color-ink-3)"}>Home</Link>
            <span aria-hidden="true">›</span>
            <Link to="/services" style={{ color: "var(--color-ink-3)", textDecoration: "none", transition: "color 160ms" }} onMouseOver={(e) => e.currentTarget.style.color = "var(--color-accent)"} onMouseOut={(e) => e.currentTarget.style.color = "var(--color-ink-3)"}>Insurance</Link>
            <span aria-hidden="true">›</span>
            <span style={{ color: "var(--color-ink)" }}>Motor Insurance</span>
          </nav>

          <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "clamp(3rem, 6vw, 5rem)", alignItems: "center" }}>
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "0.875rem", fontWeight: 600, color: "var(--color-accent)", marginBottom: "1.5rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                <Car size={16} aria-hidden="true" />
                Motor Insurance
              </div>
              <h1 id="motor-h1" style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", lineHeight: "1.1", marginBottom: "1.5rem", fontFamily: "var(--font-display)" }}>
                Renew in 15 minutes. Protected in seconds.
              </h1>
              <p style={{ fontSize: "1.125rem", color: "var(--color-ink-2)", marginBottom: "2.5rem", lineHeight: 1.75, maxWidth: "52ch" }}>
                Car and two-wheeler insurance with real claim support—not a call-centre maze. 
                We handle the process from first call to settlement.
              </p>
              <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                <Link to="/contact" className="btn btn-primary">Get Free Quote</Link>
                <a href="#motor-compare" className="btn btn-outline">Compare Plans</a>
              </div>
            </div>
            
            <div style={{ borderRadius: "12px", overflow: "hidden", border: "1px solid var(--color-border)", background: "var(--color-surface)", aspectRatio: "1/1" }}>
              <picture>
                <source srcSet={`${motorSectionWebp} 640w, ${motorSectionWebp2x} 1280w`} sizes="(max-width: 768px) 100vw, 50vw" type="image/webp" />
                <img
                  src={motorSectionImg}
                  alt="Motor Insurance"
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
              { num: "Mandatory", label: "Third-party cover by law" },
              { num: "50%", label: "NCB discount (6 claim-free years)" },
              { num: "₹0", label: "Out-of-pocket with zero-dep" },
              { num: "24 hrs", label: "Claim intimation window" },
            ].map(({ num, label }) => (
              <div key={label} style={{ textAlign: "center" }}>
                <div style={{ fontSize: "clamp(2rem, 3vw, 2.5rem)", fontWeight: 600, color: "var(--color-accent)", fontFamily: "var(--font-display)", marginBottom: "8px", lineHeight: 1 }}>{num}</div>
                <div style={{ fontSize: "0.875rem", color: "var(--color-ink-3)", lineHeight: 1.4 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compare table - Editorial */}
      <section id="motor-compare" aria-labelledby="motor-compare-heading" className="deco deco-dots deco-pos-tl" style={{ paddingBlock: "clamp(5rem, 10vw, 8rem)", background: "var(--color-bg)" }}>
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ maxWidth: "42ch", marginBottom: "clamp(3rem, 6vw, 5rem)" }}>
            <h2 id="motor-compare-heading" style={{ marginBottom: "1rem" }}>Third-Party vs Comprehensive vs Zero-Dep</h2>
            <p style={{ fontSize: "1.0625rem", color: "var(--color-ink-2)", lineHeight: 1.75 }}>
              Understanding the difference helps you avoid being under-insured when it matters most.
            </p>
          </div>
          <div style={{ overflow: "auto", borderRadius: "12px", border: "1px solid var(--color-border)", background: "var(--color-white)" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.875rem" }}>
              <thead>
                <tr style={{ background: "var(--color-surface)", borderBottom: "2px solid var(--color-border)" }}>
                  <th style={{ padding: "1.25rem 1.5rem", textAlign: "left", fontWeight: 600, color: "var(--color-ink)", whiteSpace: "nowrap", minWidth: "220px" }}>Coverage</th>
                  <th style={{ padding: "1.25rem 1.5rem", textAlign: "left", fontWeight: 600, color: "var(--color-ink)", whiteSpace: "nowrap" }}>Third-Party Only</th>
                  <th style={{ padding: "1.25rem 1.5rem", textAlign: "left", fontWeight: 600, color: "var(--color-ink)", whiteSpace: "nowrap" }}>Comprehensive</th>
                  <th style={{ padding: "1.25rem 1.5rem", textAlign: "left", fontWeight: 600, color: "var(--color-ink)", whiteSpace: "nowrap" }}>Zero Depreciation</th>
                </tr>
              </thead>
              <tbody>
                {COVERAGE_ROWS.map((row, i) => (
                  <tr key={i} style={{ background: i % 2 === 1 ? "var(--color-surface)" : "transparent", borderBottom: "1px solid var(--color-border)" }}>
                    <td style={{ padding: "1.25rem 1.5rem", fontWeight: 600, color: "var(--color-ink)" }}>{row.feature}</td>
                    <td style={{ padding: "1.25rem 1.5rem", color: row.tp === "✓" ? "var(--color-accent)" : row.tp === "✗" ? "var(--color-ink-3)" : "var(--color-ink-2)", fontWeight: row.tp === "✓" || row.tp === "✗" ? 600 : 400 }}>{row.tp}</td>
                    <td style={{ padding: "1.25rem 1.5rem", color: row.comp === "✓" ? "var(--color-accent)" : row.comp === "✗" ? "var(--color-ink-3)" : "var(--color-ink-2)", fontWeight: row.comp === "✓" || row.comp === "✗" ? 600 : 400 }}>{row.comp}</td>
                    <td style={{ padding: "1.25rem 1.5rem", color: row.zeroDep === "✓" || row.zeroDep.includes("zero") ? "var(--color-accent)" : row.zeroDep === "✗" ? "var(--color-ink-3)" : "var(--color-ink-2)", fontWeight: row.zeroDep === "✓" || row.zeroDep === "✗" || row.zeroDep.includes("zero") ? 600 : 400 }}>{row.zeroDep}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Add-ons - Editorial Grid */}
      <section aria-labelledby="addons-heading" className="deco deco-ring deco-pos-tr" style={{ paddingBlock: "clamp(5rem, 10vw, 8rem)", background: "var(--color-surface)" }}>
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ maxWidth: "42ch", marginBottom: "clamp(3rem, 6vw, 5rem)" }}>
            <h2 id="addons-heading" style={{ marginBottom: "1rem" }}>Key add-ons to consider</h2>
            <p style={{ fontSize: "1.0625rem", color: "var(--color-ink-2)", lineHeight: 1.75 }}>
              Add-ons fill the gaps in standard comprehensive plans. Each one is worth evaluating for your situation.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "clamp(1.5rem, 3vw, 2rem)" }}>
            {ADD_ONS.map((addon) => (
              <article 
                key={addon.name} 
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
                  {addon.icon}
                </div>
                <div style={{ display: "inline-block", fontSize: "0.6875rem", fontWeight: 700, color: "var(--color-accent)", background: "var(--color-accent-bg)", padding: "4px 10px", borderRadius: "6px", marginBottom: "1rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  {addon.tag}
                </div>
                <h3 style={{ fontSize: "1.125rem", marginBottom: "0.75rem", fontFamily: "var(--font-display)", fontWeight: 600 }}>{addon.name}</h3>
                <p style={{ fontSize: "0.9375rem", color: "var(--color-ink-2)", lineHeight: 1.7 }}>{addon.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Claim process + Testimonial - Editorial 2-column */}
      <section aria-labelledby="motor-claim-heading" className="deco deco-circle deco-circle--secondary deco-pos-bl" style={{ paddingBlock: "clamp(5rem, 10vw, 8rem)", background: "var(--color-bg)" }}>
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(4rem, 8vw, 6rem)", alignItems: "start" }}>
            {/* Left: Claim process */}
            <div>
              <div style={{ maxWidth: "42ch", marginBottom: "clamp(2rem, 4vw, 3rem)" }}>
                <h2 id="motor-claim-heading" style={{ marginBottom: "1rem" }}>How to file a motor insurance claim</h2>
                <p style={{ fontSize: "1.0625rem", color: "var(--color-ink-2)", lineHeight: 1.75 }}>
                  Follow these five steps—and call us first, we'll guide you through every one of them.
                </p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "clamp(1.5rem, 3vw, 2rem)" }}>
                {CLAIM_STEPS.map((step, i) => (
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

            {/* Right: Why trust us + Testimonial */}
            <div>
              <div style={{ maxWidth: "42ch", marginBottom: "clamp(2rem, 4vw, 3rem)" }}>
                <h2 style={{ marginBottom: "1rem" }}>Why clients trust us with claims</h2>
                <p style={{ fontSize: "1.0625rem", color: "var(--color-ink-2)", lineHeight: 1.75 }}>
                  The claim process is where most advisors disappear. We don't.
                </p>
              </div>
              <div style={{ background: "var(--color-white)", border: "1px solid var(--color-border)", borderRadius: "16px", padding: "clamp(2rem, 4vw, 2.5rem)" }}>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "3rem", lineHeight: 1, color: "var(--color-accent)", opacity: 0.2, marginBottom: "1rem" }} aria-hidden="true">"</div>
                <blockquote style={{ fontFamily: "var(--font-display)", fontSize: "1.0625rem", lineHeight: 1.6, color: "var(--color-ink)", fontStyle: "italic", marginBottom: "1.5rem", margin: 0 }}>
                  My car was totalled in a flood. NKT filed the claim, followed up with the surveyor, and got us ₹7.2L—the full IDV. From accident to settlement in 18 days. I didn't make a single call to the insurer myself.
                </blockquote>
                <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginTop: "1.5rem" }}>
                  <div style={{ width: "48px", height: "48px", borderRadius: "50%", background: "var(--color-accent)", color: "var(--color-white)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.125rem", fontWeight: 600, flexShrink: 0 }} role="img" aria-label="Amit V">A</div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: "0.9375rem", color: "var(--color-ink)" }}>Amit V.</div>
                    <div style={{ fontSize: "0.8125rem", color: "var(--color-ink-3)" }}>Comprehensive Car Insurance · Flood Claim · Bengaluru</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FaqAccordion items={FAQ} heading="Motor insurance questions answered" subtext="Everything you need to know before renewing or buying motor insurance." />
      <CtaBanner heading="Renew or buy motor insurance in 15 minutes" sub="Get a quote for your car or bike. Compare, choose, and get covered—we handle the paperwork." />
    </>
  );
}
