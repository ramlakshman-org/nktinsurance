import { createFileRoute, Link } from "@tanstack/react-router";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { BadgeCheck, Award, Users, Clock, Heart, ShieldCheck, ArrowRight } from "lucide-react";
import { FaqAccordion } from "../components/FaqAccordion";
import { CtaBanner } from "../components/CtaBanner";

const TITLE = "About NKT Insurance Solutions — IRDAI Licensed Advisor";
const DESC = "Meet the team behind NKT Insurance Solutions. 10+ years of independent insurance advice for Indian families across Life, Health and Motor. IRDAI licensed, LIC authorised.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const MILESTONES = [
  { year: "2014", title: "NKT Insurance Solutions founded", body: "Started with a simple goal: give families honest insurance advice, not just policies." },
  { year: "2017", title: "500 families served", body: "Expanded to Health and Motor insurance alongside our core LIC offering." },
  { year: "2020", title: "Digital claim support launched", body: "Added online claim tracking and WhatsApp-based claim assistance — clients could follow up without visiting an office." },
  { year: "2022", title: "1,000+ policies issued", body: "Crossed 1,000 active policies. Over ₹30Cr in life cover secured for Indian families." },
  { year: "2024", title: "₹50Cr+ cover managed", body: "Today we manage ₹50Cr+ in aggregate cover across life, health, and motor policies. 98% claim success rate." },
];

const VALUES = [
  { icon: <ShieldCheck size={20} />, title: "Honesty first", body: "We tell you when a plan isn't right for you — even if it means we don't earn a commission. That's the only way to build a 10-year relationship." },
  { icon: <Users size={20} />, title: "Independence", body: "We're not employed by any insurer. We compare LIC + 8 private insurers and recommend what's genuinely best for your situation." },
  { icon: <Heart size={20} />, title: "Family-first", body: "We treat clients like family — not policy numbers. Most of our new clients come from referrals by existing clients." },
  { icon: <Clock size={20} />, title: "Lifelong support", body: "The sale is just the start. Renewals, nominees, claims, additions — we're there through every stage of your policy's life." },
];

const FAQ = [
  { q: "Is NKT Insurance a company or an individual advisor?", a: "NKT Insurance Solutions is an independent insurance advisory firm run by a certified LIC agent and IRDAI-licensed insurance advisor. We're a small, dedicated team — not a large call centre. You deal with the same advisor from consultation to claim." },
  { q: "Are you affiliated with any specific insurer?", a: "We are an authorised LIC agent (which is required to sell LIC products) but we're not exclusive to LIC. We independently compare LIC and 8+ private insurers for health and motor, always recommending what's best for the client." },
  { q: "How do you make money if advice is free?", a: "We earn a commission from the insurer when a policy is issued — this is built into the premium and doesn't cost you anything extra. The commission rate is the same regardless of which insurer we recommend, so we have no financial incentive to push one insurer over another." },
  { q: "What areas do you serve?", a: "We serve clients across India. Most consultations happen over phone, WhatsApp, or video call. For clients in our city, we also offer in-person meetings at our office or at your location." },
  { q: "How do I know I can trust your recommendations?", a: "Every recommendation comes with a full comparison — plan features, premiums, claim settlement ratios, and exclusions. We show you the data and explain the logic. You make the final decision." },
];

function AboutPage() {
  useScrollReveal();
  return (
    <>
      {/* Hero - Editorial */}
      <section aria-labelledby="about-h1" style={{ paddingBlock: "clamp(4rem, 8vw, 6rem) clamp(3rem, 6vw, 5rem)", background: "var(--color-bg)" }}>
        <div className="container" style={{ maxWidth: "900px", textAlign: "center" }}>
          <nav style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", fontSize: "0.875rem", color: "var(--color-ink-3)", marginBottom: "2rem" }} aria-label="Breadcrumb">
            <Link to="/" style={{ color: "var(--color-ink-3)", textDecoration: "none", transition: "color 160ms" }} onMouseOver={(e) => e.currentTarget.style.color = "var(--color-accent)"} onMouseOut={(e) => e.currentTarget.style.color = "var(--color-ink-3)"}>Home</Link>
            <span aria-hidden="true">›</span>
            <span style={{ color: "var(--color-ink)" }}>About Us</span>
          </nav>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "0.875rem", fontWeight: 600, color: "var(--color-accent)", marginBottom: "1.5rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
            <Users size={16} aria-hidden="true" />
            About NKT
          </div>
          <h1 id="about-h1" style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", lineHeight: "1.1", marginBottom: "1.5rem", fontFamily: "var(--font-display)" }}>
            A trusted advisor, not just an insurance seller
          </h1>
          <p style={{ fontSize: "1.125rem", color: "var(--color-ink-2)", marginBottom: "2.5rem", lineHeight: 1.75, maxWidth: "55ch", margin: "0 auto 2.5rem" }}>
            For over 10 years, NKT Insurance Solutions has helped Indian families protect what matters—with honest advice, transparent comparisons, and genuine support from first call to final claim.
          </p>
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", justifyContent: "center" }}>
            <Link to="/contact" className="btn btn-primary">Talk to Us</Link>
            <a href="#our-story" className="btn btn-outline">Our Story</a>
          </div>
        </div>
      </section>

      {/* Stats - Clean */}
      <section className="deco deco-dots deco-pos-tr" style={{ paddingBlock: "clamp(3rem, 6vw, 5rem)", background: "var(--color-surface)", borderTop: "1px solid var(--color-border)", borderBottom: "1px solid var(--color-border)" }} aria-label="Key statistics">
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "clamp(2rem, 4vw, 3rem)" }}>
            {[
              { num: "10+", label: "Years of experience" },
              { num: "1,000+", label: "Families protected" },
              { num: "₹50Cr+", label: "Total cover managed" },
              { num: "98%", label: "Claim success rate" },
            ].map(({ num, label }) => (
              <div key={label} style={{ textAlign: "center" }}>
                <div style={{ fontSize: "clamp(2rem, 3vw, 2.5rem)", fontWeight: 600, color: "var(--color-accent)", fontFamily: "var(--font-display)", marginBottom: "8px", lineHeight: 1 }}>{num}</div>
                <div style={{ fontSize: "0.875rem", color: "var(--color-ink-3)", lineHeight: 1.4 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our story + milestones - Editorial 2-column */}
      <section id="our-story" aria-labelledby="story-heading" className="deco deco-ring deco-pos-bl" style={{ paddingBlock: "clamp(5rem, 10vw, 8rem)", background: "var(--color-bg)" }}>
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(4rem, 8vw, 6rem)", alignItems: "start" }}>
            {/* Left: Story + Credentials */}
            <div>
              <div style={{ maxWidth: "42ch", marginBottom: "clamp(2rem, 4vw, 3rem)" }}>
                <h2 id="story-heading" style={{ marginBottom: "1rem" }}>Why we started NKT Insurance</h2>
              </div>
              <p style={{ color: "var(--color-ink-2)", marginBottom: "1.5rem", fontSize: "1.0625rem", lineHeight: "1.75" }}>
                I started NKT Insurance Solutions because I saw how many families were underinsured—not because they couldn't afford coverage, but because nobody explained it clearly.
              </p>
              <p style={{ color: "var(--color-ink-2)", marginBottom: "1.5rem", fontSize: "1.0625rem", lineHeight: "1.75" }}>
                Most insurance sellers push the product that earns the highest commission. We built our practice on the opposite: compare everything, explain honestly, and recommend what genuinely fits.
              </p>
              <p style={{ color: "var(--color-ink-2)", marginBottom: "clamp(2.5rem, 5vw, 3.5rem)", fontSize: "1.0625rem", lineHeight: "1.75" }}>
                Today, over 90% of our new clients come from referrals by existing clients. That keeps us accountable—and it's the only way we want to grow.
              </p>

              {/* Credentials */}
              <h3 style={{ fontSize: "1.375rem", marginBottom: "1.5rem", fontFamily: "var(--font-display)" }}>Credentials</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                {[
                  { icon: <Award size={18} />, text: "LIC Authorised Agent", sub: "Certified to sell all LIC products in India" },
                  { icon: <BadgeCheck size={18} />, text: "IRDAI Licensed Advisor", sub: "Registered with Insurance Regulatory Authority of India" },
                  { icon: <ShieldCheck size={18} />, text: "Independent—not tied to any insurer", sub: "We compare LIC + 8 private insurers" },
                  { icon: <Clock size={18} />, text: "10+ years in practice", sub: "Serving families since 2014" },
                ].map(({ icon, text, sub }) => (
                  <div key={text} style={{ display: "flex", alignItems: "flex-start", gap: "1rem" }}>
                    <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "var(--color-accent-bg)", color: "var(--color-accent)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }} aria-hidden="true">
                      {icon}
                    </div>
                    <div>
                      <div style={{ fontSize: "0.9375rem", fontWeight: 600, color: "var(--color-ink)", marginBottom: "4px" }}>{text}</div>
                      <div style={{ fontSize: "0.875rem", color: "var(--color-ink-3)" }}>{sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Milestones timeline */}
            <div>
              <div style={{ maxWidth: "42ch", marginBottom: "clamp(2rem, 4vw, 3rem)" }}>
                <h2 style={{ marginBottom: "1rem" }}>Our journey</h2>
                <p style={{ fontSize: "1.0625rem", color: "var(--color-ink-2)", lineHeight: 1.75 }}>
                  From a single desk to protecting ₹50Cr+ in family cover.
                </p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "clamp(1.75rem, 3vw, 2.5rem)", position: "relative", paddingLeft: "2.5rem" }}>
                {/* Timeline line */}
                <div style={{ position: "absolute", left: "15px", top: "8px", bottom: "8px", width: "2px", background: "var(--color-border)" }} aria-hidden="true" />
                {MILESTONES.map((m) => (
                  <div key={m.year} style={{ position: "relative" }}>
                    <div style={{ position: "absolute", left: "-2.5rem", top: "2px", width: "32px", height: "32px", borderRadius: "50%", background: "var(--color-accent)", color: "var(--color-white)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.75rem", fontWeight: 700, border: "3px solid var(--color-bg)" }} aria-hidden="true">
                      {m.year.slice(-2)}
                    </div>
                    <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--color-accent)", marginBottom: "4px", letterSpacing: "0.05em" }}>{m.year}</div>
                    <h3 style={{ fontSize: "1rem", fontWeight: 600, marginBottom: "0.5rem", color: "var(--color-ink)" }}>{m.title}</h3>
                    <p style={{ fontSize: "0.9375rem", color: "var(--color-ink-2)", lineHeight: 1.7 }}>{m.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values - Editorial Grid */}
      <section aria-labelledby="values-heading" className="deco deco-diamond deco-pos-tr" style={{ paddingBlock: "clamp(5rem, 10vw, 8rem)", background: "var(--color-surface)" }}>
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ maxWidth: "42ch", marginBottom: "clamp(3rem, 6vw, 5rem)" }}>
            <h2 id="values-heading" style={{ marginBottom: "1rem" }}>How we work</h2>
            <p style={{ fontSize: "1.0625rem", color: "var(--color-ink-2)", lineHeight: 1.75 }}>
              Four principles that guide every recommendation we make.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "clamp(2rem, 4vw, 3rem)" }}>
            {VALUES.map(({ icon, title, body }) => (
              <div key={title} style={{ padding: "clamp(1.5rem, 3vw, 2rem)", background: "var(--color-white)", border: "1px solid var(--color-border)", borderRadius: "12px" }}>
                <div style={{ width: "48px", height: "48px", borderRadius: "12px", background: "var(--color-accent-bg)", color: "var(--color-accent)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1rem" }} aria-hidden="true">{icon}</div>
                <h3 style={{ fontSize: "1.125rem", marginBottom: "0.75rem", fontFamily: "var(--font-display)", fontWeight: 600 }}>{title}</h3>
                <p style={{ fontSize: "0.9375rem", color: "var(--color-ink-2)", lineHeight: 1.7 }}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial - Editorial */}
      <section aria-label="Client testimonial" style={{ paddingBlock: "clamp(5rem, 10vw, 8rem)", background: "var(--color-bg)" }}>
        <div className="container" style={{ maxWidth: "900px" }}>
          <div style={{ background: "var(--color-white)", border: "1px solid var(--color-border)", borderRadius: "16px", padding: "clamp(2.5rem, 5vw, 4rem)", display: "grid", gridTemplateColumns: "auto 1fr", gap: "clamp(2rem, 4vw, 3rem)", alignItems: "center" }}>
            <div style={{ fontFamily: "var(--font-display)", fontSize: "clamp(4rem, 8vw, 6rem)", lineHeight: 1, color: "var(--color-accent)", opacity: 0.2, userSelect: "none" }} aria-hidden="true">"</div>
            <div>
              <blockquote style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.125rem, 2vw, 1.25rem)", lineHeight: 1.6, color: "var(--color-ink)", fontStyle: "italic", marginBottom: "1.5rem", margin: 0 }}>
                I've been with NKT for 7 years. They helped me choose my life insurance, added my wife to our health plan after marriage, and handled our first motor claim last year without me having to make a single call to the insurer. That's the kind of advisor every family needs.
              </blockquote>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginTop: "1.5rem" }}>
                <div style={{ width: "48px", height: "48px", borderRadius: "50%", background: "var(--color-accent)", color: "var(--color-white)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.125rem", fontWeight: 600, flexShrink: 0 }} role="img" aria-label="Suresh K">S</div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: "0.9375rem", color: "var(--color-ink)" }}>Suresh K.</div>
                  <div style={{ fontSize: "0.8125rem", color: "var(--color-ink-3)" }}>Life + Health + Motor Client · 7 Years · Hyderabad</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FaqAccordion items={FAQ} heading="Questions about working with us" subtext="How NKT Insurance works, how we're paid, and what to expect." />
      <CtaBanner heading="Ready to work with an advisor you can trust?" sub="Free consultation—no obligation, no pressure. Just honest advice." />
    </>
  );
}
