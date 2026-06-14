import { createFileRoute, Link } from "@tanstack/react-router";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { Phone, MessageCircle, Mail, Clock, MapPin, ArrowRight } from "lucide-react";
import { WA_NUMBER, TEL, TEL_DISPLAY, EMAIL } from "../components/icons";
import { WhatsAppIcon } from "../components/icons";
import { LeadForm } from "../components/LeadForm";
import { FaqAccordion } from "../components/FaqAccordion";

const TITLE = "Contact NKT Insurance — Free 30-Minute Consultation";
const DESC = "Call, WhatsApp, or request a callback. A certified insurance advisor will respond within 30 minutes during business hours. No cost, no obligation.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

const FAQ = [
  { q: "How quickly will you respond?", a: "Within 30 minutes during business hours (Mon–Sat, 9 AM–8 PM). For WhatsApp messages, typically within 15 minutes. On Sundays and public holidays, we respond the next business day." },
  { q: "Do I need to prepare anything for the consultation?", a: "No preparation needed — just your basic details (age, family size, any existing policies). We'll guide the conversation. If you have existing policy documents handy, they're helpful but not required for the first call." },
  { q: "Is the consultation really free?", a: "Yes, completely. We're paid a commission by the insurer only if you buy a policy — the commission is built into the premium and doesn't increase your cost. The consultation itself is free regardless of whether you buy anything." },
  { q: "Can I meet in person?", a: "Yes — we welcome in-person meetings at our office. Call or WhatsApp to schedule a convenient time. We also visit clients at their home or office for senior citizens or those who prefer it." },
  { q: "What if I already have insurance — can you review my existing policies?", a: "Absolutely. A policy review is one of the most valuable things we do. Many clients discover they're over-insured in one area and under-insured in another. We check your coverage, identify gaps, and recommend adjustments — all free." },
];

function ContactPage() {
  useScrollReveal();
  return (
    <>
      {/* Hero - Editorial */}
      <section aria-labelledby="contact-h1" style={{ paddingBlock: "clamp(4rem, 8vw, 6rem) clamp(3rem, 6vw, 5rem)", background: "var(--color-bg)" }}>
        <div className="container" style={{ maxWidth: "900px", textAlign: "center" }}>
          <nav style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", fontSize: "0.875rem", color: "var(--color-ink-3)", marginBottom: "2rem" }} aria-label="Breadcrumb">
            <Link to="/" style={{ color: "var(--color-ink-3)", textDecoration: "none", transition: "color 160ms" }} onMouseOver={(e) => e.currentTarget.style.color = "var(--color-accent)"} onMouseOut={(e) => e.currentTarget.style.color = "var(--color-ink-3)"}>Home</Link>
            <span aria-hidden="true">›</span>
            <span style={{ color: "var(--color-ink)" }}>Contact</span>
          </nav>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "0.875rem", fontWeight: 600, color: "var(--color-accent)", marginBottom: "1.5rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
            <Phone size={16} aria-hidden="true" />
            Get in Touch
          </div>
          <h1 id="contact-h1" style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", lineHeight: "1.1", marginBottom: "1.5rem", fontFamily: "var(--font-display)" }}>
            Talk to a real advisor within 30 minutes
          </h1>
          <p style={{ fontSize: "1.125rem", color: "var(--color-ink-2)", marginBottom: "2.5rem", lineHeight: 1.75, maxWidth: "55ch", margin: "0 auto 2.5rem" }}>
            Three ways to reach us—call, WhatsApp, or fill the form. A certified insurance advisor will respond personally. No bots, no scripts, no call centres.
          </p>
        </div>
      </section>

      {/* Contact methods - Editorial Cards */}
      <section aria-labelledby="contact-methods-heading" className="deco deco-ring deco-pos-tr" style={{ paddingBlock: "clamp(5rem, 10vw, 8rem)", background: "var(--color-surface)" }}>
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ maxWidth: "42ch", marginBottom: "clamp(3rem, 6vw, 5rem)" }}>
            <h2 id="contact-methods-heading" style={{ marginBottom: "1rem" }}>How to reach us</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "clamp(1.5rem, 3vw, 2rem)" }}>
            <a 
              href={`tel:${TEL}`} 
              id="contact-phone-card" 
              aria-label={`Call ${TEL_DISPLAY}`}
              style={{ 
                display: "flex", 
                alignItems: "flex-start", 
                gap: "1.25rem", 
                padding: "clamp(1.5rem, 3vw, 2rem)", 
                background: "var(--color-white)", 
                border: "1px solid var(--color-border)", 
                borderRadius: "12px", 
                textDecoration: "none",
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
              <div style={{ width: "48px", height: "48px", borderRadius: "50%", background: "var(--color-accent-bg)", color: "var(--color-accent)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }} aria-hidden="true">
                <Phone size={20} />
              </div>
              <div>
                <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--color-ink-3)", marginBottom: "4px", textTransform: "uppercase", letterSpacing: "0.05em" }}>Phone</div>
                <div style={{ fontSize: "1.125rem", fontWeight: 600, color: "var(--color-ink)", marginBottom: "4px" }}>{TEL_DISPLAY}</div>
                <div style={{ fontSize: "0.875rem", color: "var(--color-ink-2)" }}>Mon–Sat, 9 AM–8 PM</div>
              </div>
            </a>
            <a
              href={`https://wa.me/${WA_NUMBER}?text=Hi%20NKT%2C%20I%20need%20insurance%20advice.`}
              id="contact-wa-card"
              aria-label="Chat on WhatsApp"
              style={{ 
                display: "flex", 
                alignItems: "flex-start", 
                gap: "1.25rem", 
                padding: "clamp(1.5rem, 3vw, 2rem)", 
                background: "var(--color-white)", 
                border: "1px solid var(--color-border)", 
                borderRadius: "12px", 
                textDecoration: "none",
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
              <div style={{ width: "48px", height: "48px", borderRadius: "50%", background: "var(--color-accent-bg)", color: "var(--color-accent)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }} aria-hidden="true">
                <MessageCircle size={20} />
              </div>
              <div>
                <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--color-ink-3)", marginBottom: "4px", textTransform: "uppercase", letterSpacing: "0.05em" }}>WhatsApp</div>
                <div style={{ fontSize: "1.125rem", fontWeight: 600, color: "var(--color-ink)", marginBottom: "4px" }}>{TEL_DISPLAY}</div>
                <div style={{ fontSize: "0.875rem", color: "var(--color-ink-2)" }}>Reply within 15 minutes</div>
              </div>
            </a>
            <a 
              href={`mailto:${EMAIL}`} 
              id="contact-email-card" 
              aria-label={`Email ${EMAIL}`}
              style={{ 
                display: "flex", 
                alignItems: "flex-start", 
                gap: "1.25rem", 
                padding: "clamp(1.5rem, 3vw, 2rem)", 
                background: "var(--color-white)", 
                border: "1px solid var(--color-border)", 
                borderRadius: "12px", 
                textDecoration: "none",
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
              <div style={{ width: "48px", height: "48px", borderRadius: "50%", background: "var(--color-accent-bg)", color: "var(--color-accent)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }} aria-hidden="true">
                <Mail size={20} />
              </div>
              <div>
                <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--color-ink-3)", marginBottom: "4px", textTransform: "uppercase", letterSpacing: "0.05em" }}>Email</div>
                <div style={{ fontSize: "1rem", fontWeight: 600, color: "var(--color-ink)", marginBottom: "4px", wordBreak: "break-word" }}>{EMAIL}</div>
                <div style={{ fontSize: "0.875rem", color: "var(--color-ink-2)" }}>Reply within 4 hours</div>
              </div>
            </a>
          </div>

          {/* Form + Hours - 2-column */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(4rem, 8vw, 6rem)", alignItems: "start", marginTop: "clamp(5rem, 10vw, 8rem)" }}>
            <div>
              <div style={{ maxWidth: "42ch", marginBottom: "clamp(2rem, 4vw, 3rem)" }}>
                <h2 style={{ marginBottom: "1rem" }}>Request a free callback</h2>
                <p style={{ fontSize: "1.0625rem", color: "var(--color-ink-2)", lineHeight: 1.75 }}>
                  Fill in 3 fields. We call you back within 30 minutes during business hours.
                </p>
              </div>
              <LeadForm />
            </div>

            <div>
              <div style={{ maxWidth: "42ch", marginBottom: "clamp(2rem, 4vw, 3rem)" }}>
                <h2>Office hours</h2>
              </div>
              <div style={{ background: "var(--color-white)", borderRadius: "12px", padding: "clamp(1.5rem, 3vw, 2rem)", border: "1px solid var(--color-border)" }}>
                <table style={{ width: "100%", fontSize: "0.9375rem" }} aria-label="Office hours">
                  <tbody>
                    {[
                      ["Monday", "9:00 AM – 8:00 PM"],
                      ["Tuesday", "9:00 AM – 8:00 PM"],
                      ["Wednesday", "9:00 AM – 8:00 PM"],
                      ["Thursday", "9:00 AM – 8:00 PM"],
                      ["Friday", "9:00 AM – 8:00 PM"],
                      ["Saturday", "9:00 AM – 6:00 PM"],
                      ["Sunday", "By appointment only"],
                    ].map(([day, hours]) => (
                      <tr key={day} style={{ borderBottom: "1px solid var(--color-border)" }}>
                        <td style={{ padding: "0.75rem 0", fontWeight: 600, color: "var(--color-ink)" }}>{day}</td>
                        <td style={{ padding: "0.75rem 0", color: "var(--color-ink-2)", textAlign: "right" }}>{hours}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div style={{ marginTop: "clamp(1.5rem, 3vw, 2rem)", paddingTop: "clamp(1.5rem, 3vw, 2rem)", borderTop: "1px solid var(--color-border)" }}>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem", marginBottom: "1.25rem" }}>
                    <MapPin size={18} style={{ color: "var(--color-accent)", marginTop: "2px", flexShrink: 0 }} aria-hidden="true" />
                    <div>
                      <div style={{ fontWeight: 600, fontSize: "0.9375rem", color: "var(--color-ink)", marginBottom: "4px" }}>Office location</div>
                      <div style={{ fontSize: "0.875rem", color: "var(--color-ink-2)", lineHeight: 1.6 }}>
                        25/293 A M G Street<br />
                        Newtown, Vaniyambadi<br />
                        Tirupathur District<br />
                        Tamil Nadu – 635752
                      </div>
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                    <Clock size={18} style={{ color: "var(--color-accent)", flexShrink: 0 }} aria-hidden="true" />
                    <div style={{ fontSize: "0.875rem", color: "var(--color-ink-2)" }}>
                      Claim support available 24/7 via WhatsApp
                    </div>
                  </div>
                </div>
              </div>

              <a
                href={`https://wa.me/${WA_NUMBER}?text=Hi%20NKT%2C%20I%20need%20insurance%20advice.`}
                className="btn btn-wa"
                style={{ width: "100%", marginTop: "1.5rem", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px" }}
                id="contact-page-wa"
              >
                <WhatsAppIcon size={16} /> WhatsApp Us Directly
              </a>
            </div>
          </div>
        </div>
      </section>

      <FaqAccordion items={FAQ} heading="Before you contact us" subtext="Quick answers to the most common questions about getting in touch." />
    </>
  );
}
