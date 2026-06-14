import { useState, type FormEvent } from "react";
import {
  ShieldCheck,
  Heart,
  Car,
  Phone,
  MessageCircle,
  Mail,
  BadgeCheck,
  Clock,
  Award,
  Users,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { WhatsAppIcon, WA_NUMBER, TEL, TEL_DISPLAY, EMAIL } from "../components/icons";
import { Spinner } from "../components/Spinner";
import { FaqAccordion } from "../components/FaqAccordion";

// Import generated customer photo assets
import fatherDaughterImg from "../assets/images/customer_father_daughter.png";
import fatherDaughterWebp from "../assets/images/customer_father_daughter.webp";
import womanPhoneImg from "../assets/images/customer_woman_phone.png";
import womanPhoneWebp from "../assets/images/customer_woman_phone.webp";
import seniorCoupleImg from "../assets/images/customer_senior_couple.png";
import seniorCoupleWebp from "../assets/images/customer_senior_couple.webp";
import olderManImg from "../assets/images/customer_older_man.png";
import olderManWebp from "../assets/images/customer_older_man.webp";
import asianWomanImg from "../assets/images/customer_asian_woman.png";
import asianWomanWebp from "../assets/images/customer_asian_woman.webp";
import youngManImg from "../assets/images/customer_young_man.png";
import youngManWebp from "../assets/images/customer_young_man.webp";
import groupFriendsImg from "../assets/images/customer_group_friends.png";
import groupFriendsWebp from "../assets/images/customer_group_friends.webp";
import lifeSectionImg from "../assets/images/life_insurance_section.png";
import lifeSectionWebp from "../assets/images/life_insurance_section.webp";
import lifeSectionWebp2x from "../assets/images/life_insurance_section@2x.webp";
import healthSectionImg from "../assets/images/health_insurance_section.png";
import healthSectionWebp from "../assets/images/health_insurance_section.webp";
import healthSectionWebp2x from "../assets/images/health_insurance_section@2x.webp";
import motorSectionImg from "../assets/images/motor_insurance_section.png";
import motorSectionWebp from "../assets/images/motor_insurance_section.webp";
import motorSectionWebp2x from "../assets/images/motor_insurance_section@2x.webp";

export const Route = createFileRoute("/")({
  component: Home,
});

const FAQ: { q: string; a: string }[] = [
  { q: "Is this service really free for me?", a: "Yes. We're paid by the insurer, not by you — there's no fee, no obligation, and no pressure to buy. You get expert comparisons and lifetime support at zero extra cost." },
  { q: "Will my information be shared with anyone?", a: "No. Your details are used only to prepare your quote and consultation. We don't sell or share your information with third parties." },
  { q: "I already have an LIC policy — can NKT still help?", a: "Absolutely. We review your existing cover, point out any gaps, and help with renewals and claims — even on policies you bought elsewhere." },
  { q: "What does \"Free Consultation\" actually involve?", a: "A short phone or WhatsApp call where we understand your needs, answer your questions, and outline your options. No forms to sign, no commitment required." },
  { q: "How accurate is the premium estimate from the calculator?", a: "It's a close starting estimate based on typical rates for your inputs. Your final premium depends on medical underwriting, vehicle details, or insurer-specific factors — we'll confirm the exact figure during your consultation." },
  { q: "What happens after I submit the form?", a: "One of our advisors calls or messages you within 30 minutes during business hours to understand your needs and walk you through your options — no scripted sales call." },
];

/* ── Coverage Calculator ─────────────────────────────────── */
interface CalculatorProps {
  selectedType: string;
  setSelectedType: (type: string) => void;
  coverAmount: number;
  setCoverAmount: (amount: number) => void;
  age: number;
  setAge: (age: number) => void;
}

function CoverageCalculator({
  selectedType,
  setSelectedType,
  coverAmount,
  setCoverAmount,
  age,
  setAge
}: CalculatorProps) {
  const [coverSpouse, setCoverSpouse] = useState(false);
  const [coverChildren, setCoverChildren] = useState(0);
  const [vehicleType, setVehicleType] = useState("car");
  const [vehicleAge, setVehicleAge] = useState("1-3");

  let estimatedPremium = 0;
  let coverDisplay = "";
  let detailsText = "";

  if (selectedType === "life") {
    const base = (coverAmount / 1000000) * 110;
    const ageFactor = 1 + Math.max(0, age - 20) * 0.055;
    estimatedPremium = Math.round(base * ageFactor);
    coverDisplay = `₹${(coverAmount / 100000).toFixed(0)} Lakhs`;
    detailsText = `Starting term life coverage for a ${age} year old`;
  } else if (selectedType === "health") {
    const base = (coverAmount / 100000) * 320;
    const memberCount = 1 + (coverSpouse ? 0.75 : 0) + (coverChildren * 0.35);
    const ageFactor = 1 + Math.max(0, age - 30) * 0.025;
    estimatedPremium = Math.round(base * memberCount * ageFactor);
    coverDisplay = `₹${(coverAmount / 100000).toFixed(0)} Lakhs`;
    detailsText = `Estimated premium for custom health floater`;
  } else {
    const rate = vehicleType === "car" ? 0.022 : 0.016;
    const ageDiscount = vehicleAge === "new" ? 1.0 : vehicleAge === "1-3" ? 0.82 : 0.65;
    estimatedPremium = Math.round((coverAmount * rate * ageDiscount) / 12);
    coverDisplay = `₹${(coverAmount / 100000).toFixed(2)} Lakhs (IDV)`;
    detailsText = `Approx. monthly premium for standard ${vehicleType}`;
  }

  const handleCalculate = () => {
    const element = document.getElementById("lead");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      const nameInput = document.getElementById("lf-name");
      if (nameInput) {
        setTimeout(() => nameInput.focus(), 500);
      }
    }
  };

  return (
    <div className="calc-container">
      <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
        <span style={{ fontSize: "0.72rem", color: "var(--color-accent)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }}>
          Live Premium Estimator
        </span>
        <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--color-ink)", margin: 0 }}>
          Estimate Your Insurance Plan
        </h3>
      </div>

      <div className="calc-toggle-group">
        <button
          type="button"
          className={`calc-toggle-btn ${selectedType === "life" ? "calc-toggle-btn--active" : ""}`}
          onClick={() => {
            setSelectedType("life");
            setCoverAmount(5000000);
          }}
        >
          Life (LIC)
        </button>
        <button
          type="button"
          className={`calc-toggle-btn ${selectedType === "health" ? "calc-toggle-btn--active" : ""}`}
          onClick={() => {
            setSelectedType("health");
            setCoverAmount(500000);
          }}
        >
          Health
        </button>
        <button
          type="button"
          className={`calc-toggle-btn ${selectedType === "motor" ? "calc-toggle-btn--active" : ""}`}
          onClick={() => {
            setSelectedType("motor");
            setCoverAmount(400000);
          }}
        >
          Motor
        </button>
      </div>

      {selectedType === "life" && (
        <>
          <div className="calc-slider-group">
            <div className="calc-slider-header">
              <span>Required Life Cover</span>
              <span className="calc-slider-val">{coverDisplay}</span>
            </div>
            <input
              type="range"
              min="1000000"
              max="20000000"
              step="500000"
              value={coverAmount}
              onChange={(e) => setCoverAmount(Number(e.target.value))}
              className="calc-slider"
            />
          </div>
          <div className="calc-slider-group">
            <div className="calc-slider-header">
              <span>Your Age</span>
              <span className="calc-slider-val">{age} Years</span>
            </div>
            <input
              type="range"
              min="18"
              max="65"
              step="1"
              value={age}
              onChange={(e) => setAge(Number(e.target.value))}
              className="calc-slider"
            />
          </div>
        </>
      )}

      {selectedType === "health" && (
        <>
          <div className="calc-slider-group">
            <div className="calc-slider-header">
              <span>Health Cover Sum Insured</span>
              <span className="calc-slider-val">{coverDisplay}</span>
            </div>
            <input
              type="range"
              min="300000"
              max="5000000"
              step="50000"
              value={coverAmount}
              onChange={(e) => setCoverAmount(Number(e.target.value))}
              className="calc-slider"
            />
          </div>
          <div className="calc-slider-group">
            <div className="calc-slider-header">
              <span>Age of Oldest Member</span>
              <span className="calc-slider-val">{age} Years</span>
            </div>
            <input
              type="range"
              min="18"
              max="75"
              step="1"
              value={age}
              onChange={(e) => setAge(Number(e.target.value))}
              className="calc-slider"
            />
          </div>
          <div style={{ display: "flex", gap: "16px", alignItems: "center", marginTop: "4px" }}>
            <label style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.78rem", cursor: "pointer", color: "var(--color-ink)", fontWeight: 500 }}>
              <input
                type="checkbox"
                checked={coverSpouse}
                onChange={(e) => setCoverSpouse(e.target.checked)}
                style={{ accentColor: "var(--color-accent)", cursor: "pointer" }}
              />
              Spouse
            </label>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.78rem", color: "var(--color-ink)", fontWeight: 500 }}>
              <span>Children:</span>
              <select
                value={coverChildren}
                onChange={(e) => setCoverChildren(Number(e.target.value))}
                style={{ padding: "2px 6px", borderRadius: "4px", border: "1px solid var(--color-border)", background: "var(--color-bg)", outline: "none", cursor: "pointer", fontSize: "0.75rem" }}
              >
                <option value="0">0</option>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
              </select>
            </div>
          </div>
        </>
      )}

      {selectedType === "motor" && (
        <>
          <div className="calc-slider-group">
            <div className="calc-slider-header">
              <span>Vehicle Insured Value (IDV)</span>
              <span className="calc-slider-val">{coverDisplay}</span>
            </div>
            <input
              type="range"
              min="50000"
              max="2500000"
              step="25000"
              value={coverAmount}
              onChange={(e) => setCoverAmount(Number(e.target.value))}
              className="calc-slider"
            />
          </div>
          <div style={{ display: "flex", gap: "12px", marginTop: "4px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "4px", flex: 1 }}>
              <label style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--color-ink-3)" }}>Vehicle Type</label>
              <select
                value={vehicleType}
                onChange={(e) => {
                  setVehicleType(e.target.value);
                  setCoverAmount(e.target.value === "car" ? 500000 : 100000);
                }}
                style={{ height: "32px", padding: "0 8px", borderRadius: "6px", border: "1px solid var(--color-border)", background: "var(--color-bg)", fontSize: "0.8rem", cursor: "pointer", outline: "none" }}
              >
                <option value="car">Car (4-Wheeler)</option>
                <option value="bike">Two-Wheeler</option>
              </select>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "4px", flex: 1 }}>
              <label style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--color-ink-3)" }}>Vehicle Age</label>
              <select
                value={vehicleAge}
                onChange={(e) => setVehicleAge(e.target.value)}
                style={{ height: "32px", padding: "0 8px", borderRadius: "6px", border: "1px solid var(--color-border)", background: "var(--color-bg)", fontSize: "0.8rem", cursor: "pointer", outline: "none" }}
              >
                <option value="new">Brand New</option>
                <option value="1-3">1 to 3 Years</option>
                <option value="3+">3+ Years</option>
              </select>
            </div>
          </div>
        </>
      )}

      <div className="calc-result-panel">
        <div className="calc-result-title">Estimated Monthly Premium</div>
        <div className="calc-result-value">
          ₹{estimatedPremium.toLocaleString("en-IN")}
        </div>
        <div className="calc-result-sub">{detailsText}</div>
      </div>

      <button
        type="button"
        className="btn btn-primary"
        onClick={handleCalculate}
        style={{ width: "100%", height: "46px" }}
      >
        Get Free Expert Consultation <ArrowRight size={15} style={{ marginLeft: "4px" }} />
      </button>
    </div>
  );
}

/* ── Form ─────────────────────────────────────────────────── */
type FieldErr = { name?: string; phone?: string };

interface LeadFormProps {
  insType: string;
  setInsType: (val: string) => void;
  coverAmount: number;
  age: number;
}

function LeadForm({ insType, setInsType, coverAmount, age }: LeadFormProps) {
  const [errors, setErrors] = useState<FieldErr>({});
  const [loading, setLoading] = useState(false);

  const validateField = (field: keyof FieldErr, value: string) => {
    setErrors((prev) => {
      const next = { ...prev };
      if (field === "name") {
        if (!value.trim()) next.name = "Please enter your name";
        else delete next.name;
      } else if (field === "phone") {
        if (!value.trim() || value.replace(/\D/g, "").length < 10)
          next.phone = "Please enter a valid 10-digit number";
        else delete next.phone;
      }
      return next;
    });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "").trim();
    const phone = String(fd.get("phone") || "").trim();
    const interest = String(fd.get("interest") || "insurance");

    const next: FieldErr = {};
    if (!name) next.name = "Please enter your name";
    if (!phone || phone.replace(/\D/g, "").length < 10)
      next.phone = "Please enter a valid 10-digit number";
    setErrors(next);
    if (Object.keys(next).length) return;

    setLoading(true);
    const coverLakhs = coverAmount ? (coverAmount / 100000).toFixed(0) : "";
    const detailString = coverLakhs ? ` (Cover Interest: ₹${coverLakhs}L, Age: ${age})` : "";
    const text = `Hi NKT, I'm ${name} and I'd like advice on ${interest} insurance${detailString}.`;
    setTimeout(() => {
      window.location.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
      setLoading(false);
    }, 300);
  };

  return (
    <div className="form-card">
      <form onSubmit={handleSubmit} noValidate aria-label="Consultation request form">
        {/* Name */}
        <div className="form-group">
          <label htmlFor="lf-name">Full Name <span aria-hidden="true">*</span></label>
          <input
            className="form-input"
            type="text"
            id="lf-name"
            name="name"
            autoComplete="name"
            placeholder="Your name"
            required
            aria-required="true"
            onBlur={(e) => validateField("name", e.target.value)}
            aria-invalid={errors.name ? "true" : undefined}
            style={{
              borderColor: errors.name ? "var(--color-error)" : undefined,
              boxShadow: errors.name ? "0 0 0 1px var(--color-error)" : undefined
            }}
          />
          <span className="form-helper form-helper--error" role="alert" style={{ 
            color: "var(--color-error)", 
            fontSize: "0.8125rem",
            minHeight: "1.25rem",
            display: "block",
            marginTop: "4px"
          }}>
            {errors.name || ""}
          </span>
        </div>

        {/* Phone */}
        <div className="form-group">
          <label htmlFor="lf-phone">Mobile Number <span aria-hidden="true">*</span></label>
          <input
            className="form-input"
            type="tel"
            id="lf-phone"
            name="phone"
            autoComplete="tel"
            placeholder="+91 9XXXXXXXXX"
            required
            aria-required="true"
            onBlur={(e) => validateField("phone", e.target.value)}
            aria-invalid={errors.phone ? "true" : undefined}
            pattern="[+]?[0-9\s\-]{10,15}"
            style={{
              borderColor: errors.phone ? "var(--color-error)" : undefined,
              boxShadow: errors.phone ? "0 0 0 1px var(--color-error)" : undefined
            }}
          />
          <span className="form-helper form-helper--error" role="alert" style={{ 
            color: "var(--color-error)", 
            fontSize: "0.8125rem",
            minHeight: "1.25rem",
            display: "block",
            marginTop: "4px"
          }}>
            {errors.phone || ""}
          </span>
        </div>

        {/* Insurance type */}
        <div className="form-group">
          <label htmlFor="lf-interest">I'm interested in <span aria-hidden="true">*</span></label>
          <select
            className="form-input form-select"
            id="lf-interest"
            name="interest"
            value={insType}
            onChange={(e) => setInsType(e.target.value)}
            required
          >
            <option value="life">Life Insurance (LIC)</option>
            <option value="health">Health Insurance</option>
            <option value="motor">Motor Insurance</option>
            <option value="lic">LIC Specific Plans</option>
            <option value="other">Other / Not sure</option>
          </select>
        </div>

        <button
          type="submit"
          className="btn btn-primary form-submit"
          id="lf-submit"
          data-loading={loading ? "true" : undefined}
          disabled={loading}
          style={{ 
            height: "48px", 
            display: "flex", 
            alignItems: "center", 
            justifyContent: "center", 
            gap: "8px",
            opacity: loading ? 0.7 : 1,
            cursor: loading ? "not-allowed" : "pointer"
          }}
        >
          {loading && <Spinner size={16} color="currentColor" />}
          {loading ? "Connecting…" : "Request Free Callback"}
        </button>

        <a
          href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(`Hi NKT, I'd like a consultation about ${insType} insurance${coverAmount ? ` (Cover: ₹${(coverAmount/100000).toFixed(0)}L, Age: ${age})` : ""}.`)}`}
          className="btn btn-wa form-submit"
          id="lf-whatsapp"
          style={{ marginTop: "var(--space-3)", height: "48px", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}
        >
          <WhatsAppIcon size={16} /> WhatsApp Instead
        </a>
      </form>
    </div>
  );
}

/* ── Home ─────────────────────────────────────────────────── */
function Home() {
  useScrollReveal();
  const [insType, setInsType] = useState("life");
  const [coverAmount, setCoverAmount] = useState(5000000);
  const [age, setAge] = useState(30);

  return (
    <>
      {/* ══ HERO ══════════════════════════════════════════════ */}
      <section className="hero bg-grid-pattern" id="home" aria-labelledby="hero-headline">
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div className="hero__grid split-2col-hero">

            {/* Left — content */}
            <div className="hero__content">
              <h1 className="hero__headline" id="hero-headline" style={{ maxWidth: "20ch" }}>
                Your family's financial security starts here
              </h1>

              <p className="hero__sub" style={{ fontSize: "1.125rem", maxWidth: "52ch", lineHeight: 1.7, color: "var(--color-ink-2)", marginBottom: "clamp(2rem, 4vw, 2.5rem)" }}>
                Expert guidance on Life, Health & Motor insurance for Indian families. 
                Transparent advice, personalized solutions, lifelong support—from your trusted neighborhood advisor.
              </p>

              <div className="hero__ctas" style={{ display: "flex", gap: "16px", flexWrap: "wrap", marginBottom: "clamp(2.5rem, 5vw, 3.5rem)" }}>
                <a href="#lead" className="btn btn-primary" id="hero-cta-consult" style={{ height: "56px", fontSize: "1rem", paddingInline: "32px" }}>
                  Request Free Consultation
                </a>
                <a
                  href={`https://wa.me/${WA_NUMBER}`}
                  className="btn btn-outline"
                  id="hero-cta-whatsapp"
                  style={{ display: "inline-flex", alignItems: "center", gap: "10px", height: "56px", fontSize: "1rem" }}
                >
                  <MessageCircle size={18} />
                  Chat on WhatsApp
                </a>
              </div>

            </div>

            {/* Right — Human-Centric Asymmetric Photo Grid */}
            <div className="photo-grid" aria-label="Our happy customers grid">
              {/* Column 1 */}
              <div className="photo-grid__col">
                <div className="photo-grid__card photo-grid__card--h-sm photo-grid__card--circle-anim-1">
                  <picture>
                    <source srcSet={fatherDaughterWebp} type="image/webp" />
                    <img src={fatherDaughterImg} alt="Happy father and daughter" loading="lazy" decoding="async" />
                  </picture>
                </div>
                <div className="photo-grid__card photo-grid__card--h-lg">
                  <picture>
                    <source srcSet={olderManWebp} type="image/webp" />
                    <img src={olderManImg} alt="Older customer sitting in outdoor cafe checking phone" loading="lazy" decoding="async" />
                  </picture>
                </div>
              </div>

              {/* Column 2 */}
              <div className="photo-grid__col">
                <div className="photo-grid__card photo-grid__card--h-md photo-grid__card--circle-anim-2">
                  <picture>
                    <source srcSet={womanPhoneWebp} type="image/webp" />
                    <img src={womanPhoneImg} alt="Young woman smiling and using phone indoors" loading="lazy" decoding="async" />
                  </picture>
                </div>
                <div className="photo-grid__secondary-card">
                  <h4 className="photo-grid__secondary-title">Happy customers</h4>
                  <div className="photo-grid__secondary-stats">
                    <div className="photo-grid__secondary-avatars">
                      <div className="photo-grid__secondary-avatar" style={{ backgroundImage: `url(${youngManWebp})` }} />
                      <div className="photo-grid__secondary-avatar" style={{ backgroundImage: `url(${asianWomanWebp})` }} />
                      <div className="photo-grid__secondary-avatar" style={{ backgroundImage: `url(${groupFriendsWebp})` }} />
                    </div>
                    <span className="photo-grid__secondary-count">1,000+</span>
                  </div>
                </div>
                <div className="photo-grid__card photo-grid__card--h-md">
                  <picture>
                    <source srcSet={youngManWebp} type="image/webp" />
                    <img src={youngManImg} alt="Young client outdoors looking at phone" loading="lazy" decoding="async" />
                  </picture>
                </div>
              </div>

              {/* Column 3 */}
              <div className="photo-grid__col">
                <div className="photo-grid__card photo-grid__card--h-sm photo-grid__card--circle-anim-1">
                  <picture>
                    <source srcSet={seniorCoupleWebp} type="image/webp" />
                    <img src={seniorCoupleImg} alt="Happy senior couple smiling together" loading="lazy" decoding="async" />
                  </picture>
                </div>
                <div className="photo-grid__card photo-grid__card--h-md">
                  <picture>
                    <source srcSet={asianWomanWebp} type="image/webp" />
                    <img src={asianWomanImg} alt="Smiling senior customer" loading="lazy" decoding="async" />
                  </picture>
                </div>
                <div className="photo-grid__card photo-grid__card--h-sm photo-grid__card--circle-anim-2">
                  <picture>
                    <source srcSet={groupFriendsWebp} type="image/webp" />
                    <img src={groupFriendsImg} alt="Happy clients at a cafe" loading="lazy" decoding="async" />
                  </picture>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ══ TRUST BAR ══════════════════════════════════════════ */}
      <div className="trust-bar" style={{ background: "var(--color-accent)", borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBlock: "clamp(2rem, 4vw, 3rem)" }}>
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          {/* Headline stats */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "clamp(1.5rem, 4vw, 3rem)", maxWidth: "640px", margin: "0 auto" }}>
            {[
              { num: "10+", label: "Years of Trusted Service" },
              { num: "1,000+", label: "Families Protected" },
              { num: "₹50Cr+", label: "Coverage Secured" },
            ].map(({ num, label }) => (
              <div key={label} style={{ textAlign: "center" }}>
                <div style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", fontWeight: 600, color: "var(--color-dark-ink)", fontFamily: "var(--font-display)", lineHeight: 1, marginBottom: "6px" }}>{num}</div>
                <div style={{ fontSize: "0.8125rem", fontWeight: 500, color: "var(--color-dark-ink-2)", lineHeight: 1.4 }}>{label}</div>
              </div>
            ))}
          </div>

          {/* Divider */}
          <div style={{ height: "1px", background: "rgba(255,255,255,0.15)", maxWidth: "640px", margin: "clamp(1.5rem, 3vw, 2rem) auto" }} />

          {/* Credential badges */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", flexWrap: "wrap", gap: "clamp(1.5rem, 3vw, 2.5rem)" }}>
            {[
              { icon: <BadgeCheck size={16} />, text: "IRDAI Authorised" },
              { icon: <Award size={16} />, text: "LIC Licensed" },
              { icon: <CheckCircle2 size={16} />, text: "Cashless Network" },
              { icon: <Clock size={16} />, text: "24/7 Claim Support" },
            ].map(({ icon, text }) => (
              <div key={text} style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--color-dark-ink)", fontSize: "0.875rem", fontWeight: 500 }}>
                <span aria-hidden="true" style={{ opacity: 0.9 }}>{icon}</span>
                {text}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ══ PREMIUM CALCULATOR ══════════════════════════ */}
      <section className="section" id="estimator" aria-labelledby="estimator-heading" style={{ paddingBlock: "clamp(5rem, 10vw, 8rem)", background: "var(--color-surface)" }}>
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ display: "grid", gridTemplateColumns: "5fr 7fr", gap: "clamp(3rem, 6vw, 5rem)", alignItems: "start" }}>
            <div style={{ position: "sticky", top: "100px" }}>
              <h2 id="estimator-heading" style={{ marginBottom: "1rem" }}>
                Estimate your premium in minutes
              </h2>
              <p style={{ fontSize: "1.0625rem", color: "var(--color-ink-2)", marginBottom: "2rem", lineHeight: 1.75 }}>
                Get instant premium estimates for Life, Health, and Motor insurance. 
                Adjust coverage to see how it affects your monthly cost—no signup required.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                  <CheckCircle2 size={20} style={{ color: "var(--color-accent)", flexShrink: 0, marginTop: "2px" }} />
                  <span style={{ fontSize: "0.9375rem", color: "var(--color-ink-2)" }}>Compare LIC and private insurers</span>
                </div>
                <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                  <CheckCircle2 size={20} style={{ color: "var(--color-accent)", flexShrink: 0, marginTop: "2px" }} />
                  <span style={{ fontSize: "0.9375rem", color: "var(--color-ink-2)" }}>Instant calculation based on current rates</span>
                </div>
                <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                  <CheckCircle2 size={20} style={{ color: "var(--color-accent)", flexShrink: 0, marginTop: "2px" }} />
                  <span style={{ fontSize: "0.9375rem", color: "var(--color-ink-2)" }}>Pre-fill consultation form with one click</span>
                </div>
              </div>
            </div>
            
            <div style={{ background: "var(--color-white)", padding: "clamp(2rem, 4vw, 3rem)", borderRadius: "16px", border: "1px solid var(--color-border)", boxShadow: "0 4px 24px rgba(0,0,0,0.04)" }}>
              <CoverageCalculator
                selectedType={insType}
                setSelectedType={setInsType}
                coverAmount={coverAmount}
                setCoverAmount={setCoverAmount}
                age={age}
                setAge={setAge}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ══ SERVICES (editorial feature blocks) ════════════════ */}
      <section className="services section" id="services" aria-labelledby="services-title" style={{ paddingBlock: "clamp(5rem, 10vw, 8rem)", background: "var(--color-bg)" }}>
        <div className="container">
          <div className="services__intro" style={{ maxWidth: "42ch", marginBottom: "clamp(3rem, 6vw, 5rem)" }}>
            <h2 id="services-title" style={{ marginBottom: "1rem" }}>
              Complete protection for every stage of life
            </h2>
            <p style={{ fontSize: "1.125rem", color: "var(--color-ink-2)" }}>
              From securing your family's future to protecting your health and assets—expert guidance 
              tailored to your needs.
            </p>
          </div>

          {/* Life Insurance */}
          <article className="service-block" id="svc-life" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(3rem, 6vw, 5rem)", alignItems: "center", paddingBlock: "clamp(3rem, 6vw, 4rem)", borderTop: "1px solid var(--color-border)" }}>
            <div className="service-block__text">
              <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "0.875rem", fontWeight: 600, color: "var(--color-accent)", marginBottom: "1rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                <ShieldCheck size={16} aria-hidden="true" />
                Life Insurance
              </div>
              <h3 style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", marginBottom: "1rem", fontFamily: "var(--font-display)" }}>
                Secure your family's financial future
              </h3>
              <p style={{ fontSize: "1.0625rem", color: "var(--color-ink-2)", marginBottom: "1.5rem", lineHeight: 1.75 }}>
                LIC plans designed for long-term financial stability. From term cover to endowment 
                policies, we'll help you choose the right protection for your loved ones.
              </p>
              <ul style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "2rem", listStyle: "none" }}>
                {["Family financial security", "Retirement planning", "Child education fund", "Wealth creation"].map((item) => (
                  <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: "12px", fontSize: "0.9375rem", color: "var(--color-ink-2)" }}>
                    <CheckCircle2 size={18} style={{ color: "var(--color-accent)", flexShrink: 0, marginTop: "2px" }} />
                    {item}
                  </li>
                ))}
              </ul>
              <a href="/life-insurance" className="btn btn-outline" style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                Learn More <ArrowRight size={16} />
              </a>
            </div>
            <div style={{ position: "relative", aspectRatio: "4/3", borderRadius: "12px", overflow: "hidden", background: "var(--color-surface)" }}>
              <picture>
                <source srcSet={`${lifeSectionWebp} 640w, ${lifeSectionWebp2x} 1280w`} sizes="(max-width: 768px) 100vw, 50vw" type="image/webp" />
                <img
                  src={lifeSectionImg}
                  alt="Life Insurance"
                  loading="lazy"
                  decoding="async"
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover"
                  }}
                />
              </picture>
            </div>
          </article>

          {/* Health Insurance */}
          <article className="service-block" id="svc-health" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(3rem, 6vw, 5rem)", alignItems: "center", paddingBlock: "clamp(3rem, 6vw, 4rem)", borderTop: "1px solid var(--color-border)" }}>
            <div style={{ position: "relative", aspectRatio: "4/3", borderRadius: "12px", overflow: "hidden", background: "var(--color-surface)", order: -1 }}>
              <picture>
                <source srcSet={`${healthSectionWebp} 640w, ${healthSectionWebp2x} 1280w`} sizes="(max-width: 768px) 100vw, 50vw" type="image/webp" />
                <img
                  src={healthSectionImg}
                  alt="Health Insurance"
                  loading="lazy"
                  decoding="async"
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover"
                  }}
                />
              </picture>
            </div>
            <div className="service-block__text">
              <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "0.875rem", fontWeight: 600, color: "var(--color-accent)", marginBottom: "1rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                <Heart size={16} aria-hidden="true" />
                Health Insurance
              </div>
              <h3 style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", marginBottom: "1rem", fontFamily: "var(--font-display)" }}>
                Quality healthcare without financial stress
              </h3>
              <p style={{ fontSize: "1.0625rem", color: "var(--color-ink-2)", marginBottom: "1.5rem", lineHeight: 1.75 }}>
                Comprehensive medical coverage with access to cashless treatment at network hospitals. 
                Individual plans, family floaters, and senior citizen policies.
              </p>
              <ul style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "2rem", listStyle: "none" }}>
                {["Cashless hospitalization", "Pre & post-hospitalization", "Critical illness coverage", "Tax benefits"].map((item) => (
                  <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: "12px", fontSize: "0.9375rem", color: "var(--color-ink-2)" }}>
                    <CheckCircle2 size={18} style={{ color: "var(--color-accent)", flexShrink: 0, marginTop: "2px" }} />
                    {item}
                  </li>
                ))}
              </ul>
              <a href="/health-insurance" className="btn btn-outline" style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                Learn More <ArrowRight size={16} />
              </a>
            </div>
          </article>

          {/* Motor Insurance */}
          <article className="service-block" id="svc-motor" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(3rem, 6vw, 5rem)", alignItems: "center", paddingBlock: "clamp(3rem, 6vw, 4rem)", borderTop: "1px solid var(--color-border)", borderBottom: "1px solid var(--color-border)" }}>
            <div className="service-block__text">
              <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "0.875rem", fontWeight: 600, color: "var(--color-accent)", marginBottom: "1rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                <Car size={16} aria-hidden="true" />
                Motor Insurance
              </div>
              <h3 style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", marginBottom: "1rem", fontFamily: "var(--font-display)" }}>
                Drive with confidence and protection
              </h3>
              <p style={{ fontSize: "1.0625rem", color: "var(--color-ink-2)", marginBottom: "1.5rem", lineHeight: 1.75 }}>
                Comprehensive and third-party coverage for cars and two-wheelers. Quick claims, 
                competitive premiums, and hassle-free renewals.
              </p>
              <ul style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "2rem", listStyle: "none" }}>
                {["Own damage coverage", "Third-party liability", "Quick claim settlement", "24/7 roadside assistance"].map((item) => (
                  <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: "12px", fontSize: "0.9375rem", color: "var(--color-ink-2)" }}>
                    <CheckCircle2 size={18} style={{ color: "var(--color-accent)", flexShrink: 0, marginTop: "2px" }} />
                    {item}
                  </li>
                ))}
              </ul>
              <a href="/motor-insurance" className="btn btn-outline" style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                Learn More <ArrowRight size={16} />
              </a>
            </div>
            <div style={{ position: "relative", aspectRatio: "4/3", borderRadius: "12px", overflow: "hidden", background: "var(--color-surface)" }}>
              <picture>
                <source srcSet={`${motorSectionWebp} 640w, ${motorSectionWebp2x} 1280w`} sizes="(max-width: 768px) 100vw, 50vw" type="image/webp" />
                <img
                  src={motorSectionImg}
                  alt="Motor Insurance"
                  loading="lazy"
                  decoding="async"
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover"
                  }}
                />
              </picture>
            </div>
          </article>
        </div>
      </section>

      {/* ══ WHY NKT (numbered list, dark section) ═════════════ */}
      <section className="why section" id="why" aria-labelledby="why-title">
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div className="why__grid">

            {/* Left — heading + CTA */}
            <div className="why__left">
              <h2>Insurance done the right way</h2>
              <p>
                We're not a call centre. We're a dedicated advisor who stays
                with you from your first question to your last claim — and
                every renewal in between.
              </p>
              <a href="#lead" className="btn btn-primary" id="why-cta">
                Talk to an Advisor
              </a>
            </div>

            {/* Right — numbered list */}
            <ol className="why__list" aria-label="Reasons to choose NKT">
              {[
                {
                  num: "01",
                  title: "Independent, unbiased advice",
                  body: "We compare plans across LIC and multiple insurers — recommending what's right for you, not what pays the highest commission.",
                },
                {
                  num: "02",
                  title: "Personalised for your family",
                  body: "Custom plans matched to your goals, dependents, budget, and risk profile. No one-size-fits-all.",
                },
                {
                  num: "03",
                  title: "Fast, hands-on claim support",
                  body: "When you need to file a claim, we're with you through every step — so you're never left on hold with a call centre.",
                },
                {
                  num: "04",
                  title: "Lifelong partnership",
                  body: "We don't disappear after the sale. Renewals, additions, nominees — we manage it all for the life of your policy.",
                },
              ].map(({ num, title, body }) => (
                <li className="why__item" key={num}>
                  <span className="why__num" aria-hidden="true">{num}</span>
                  <div>
                    <div className="why__item-title">{title}</div>
                    <p className="why__item-body">{body}</p>
                  </div>
                </li>
              ))}
            </ol>

          </div>
        </div>
      </section>

      {/* ══ PROCESS ══════════════════════════════════════════ */}
      <section className="process section" id="how-it-works" aria-labelledby="process-title">
        <div className="container">
          <div className="process__header">
            <h2 id="process-title">A simple path to the right policy</h2>
            <p>No jargon. No pressure. Just a clear, four-step process designed around your needs.</p>
          </div>
          <ol className="process__steps">
            {[
              {
                num: "01",
                title: "Free Consultation",
                body: "Book a call — no cost, no obligation. We listen first.",
              },
              {
                num: "02",
                title: "Needs Analysis",
                body: "We map your goals, dependants, and risks to find the gaps.",
              },
              {
                num: "03",
                title: "Plan Recommendation",
                body: "Compare the best-fit plans side by side, in plain language.",
              },
              {
                num: "04",
                title: "Policy & Lifetime Support",
                body: "Smooth issuance, then we stay — renewals, claims, and all.",
              },
            ].map(({ num, title, body }) => (
              <li className="process__step" key={num}>
                <div className="process__step-num" aria-label={`Step ${num}`}>{num}</div>
                <div className="process__step-title">{title}</div>
                <p
                  className="process__step-body"
                  dangerouslySetInnerHTML={{ __html: body }}
                />
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ══ TESTIMONIALS (asymmetric pull-quote layout) ══════════ */}
      <section className="testimonials section" id="testimonials" aria-labelledby="testimonials-title">
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div className="testimonials__header">
            <h2 id="testimonials-title">Families who trust NKT</h2>
            <p>Real clients. Real plans. Real outcomes.</p>
          </div>

          <div className="testimonials__layout">
            {/* Primary large quote */}
            <article className="testimonial-primary">
              <div className="testimonial-primary__mark" aria-hidden="true">"</div>
              <blockquote className="testimonial-primary__quote">
                NKT helped me pick the right LIC plan for my children's
                education. The process was simple, the advice was honest, and
                they followed up even after the policy was issued — something
                no one had done before.
              </blockquote>
              <footer className="testimonial-primary__footer">
                <div
                  className="testimonial-primary__avatar"
                  role="img"
                  aria-label="Rajesh Kumar"
                >
                  R
                </div>
                <div>
                  <div className="testimonial-primary__name">Rajesh Kumar</div>
                  <div className="testimonial-primary__plan">LIC Life Insurance · Mumbai</div>
                </div>
              </footer>
            </article>

            {/* Secondary quotes */}
            <article className="testimonial-secondary">
              <blockquote className="testimonial-secondary__quote">
                "Excellent service. They explained every clause before I signed, and got us a family floater that actually fits our needs — not just the cheapest option."
              </blockquote>
              <footer className="testimonial-secondary__footer">
                <div
                  className="testimonial-secondary__avatar"
                  role="img"
                  aria-label="Priya Sharma"
                >
                  P
                </div>
                <div>
                  <div className="testimonial-secondary__name">Priya Sharma</div>
                  <div className="testimonial-secondary__plan">Family Health Cover</div>
                </div>
              </footer>
            </article>

            <article className="testimonial-secondary">
              <blockquote className="testimonial-secondary__quote">
                "Renewed my car policy in 20 minutes and saved nearly ₹4,000. When I had an accident two months later, NKT handled the entire claim — I just had to sign."
              </blockquote>
              <footer className="testimonial-secondary__footer">
                <div
                  className="testimonial-secondary__avatar"
                  role="img"
                  aria-label="Amit Verma"
                >
                  A
                </div>
                <div>
                  <div className="testimonial-secondary__name">Amit Verma</div>
                  <div className="testimonial-secondary__plan">Comprehensive Car Insurance</div>
                </div>
              </footer>
            </article>
          </div>
        </div>
      </section>

      {/* ══ ABOUT ════════════════════════════════════════════ */}
      <section className="about section" id="about" aria-labelledby="about-title">
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div className="about__grid">

            <div className="about__content">
              <h2 id="about-title">Your Trusted Insurance Partner</h2>
              <p>
                NKT Insurance Solutions is an independent insurance advisory
                firm dedicated to helping Indian families make informed
                decisions. We work with LIC and multiple leading insurers to
                find you the right cover — not the easiest sell.
              </p>
              <ul className="about__highlights" aria-label="Key highlights">
                {[
                  "Independent advisors — no insurer pressure",
                  "LIC + multi-insurer access",
                  "Transparent, side-by-side comparisons",
                  "Lifetime renewals and claims support",
                ].map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <div className="about__ctas">
                <a href="#lead" className="btn btn-primary" id="about-cta-consult">
                  Book Consultation
                </a>
                <a href={`tel:${TEL}`} className="btn btn-outline" id="about-cta-phone">
                  <Phone size={14} aria-hidden="true" /> {TEL_DISPLAY}
                </a>
              </div>
            </div>

            {/* Stats grid */}
            <div className="about__stats" aria-label="Performance statistics">
              {[
                { num: "1,000+", label: "Policies Issued" },
                { num: "98%", label: "Claim Success Rate" },
                { num: "10+", label: "Years of Expertise" },
                { num: "24/7", label: "Customer Support" },
              ].map(({ num, label }) => (
                <div className="about__stat" key={label}>
                  <span className="about__stat-num">{num}</span>
                  <span className="about__stat-label">{label}</span>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ══ FAQ ══════════════════════════════════════════════ */}
      <FaqAccordion
        items={FAQ}
        heading="Common questions before you reach out"
        subtext="Plain answers — no jargon, no sales pitch."
      />

      {/* ══ LEAD FORM ════════════════════════════════════════ */}
      <section id="lead" aria-labelledby="lead-title" style={{ paddingBlock: "clamp(5rem, 10vw, 8rem)", background: "var(--color-dark)" }}>
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(3rem, 6vw, 5rem)", alignItems: "start" }}>

            <div style={{ position: "sticky", top: "100px" }}>
              <h2 id="lead-title" style={{ marginBottom: "1rem", color: "var(--color-dark-ink)" }}>
                Start the conversation
              </h2>
              <p style={{ fontSize: "1.0625rem", color: "var(--color-dark-ink-2)", marginBottom: "2.5rem", lineHeight: 1.75 }}>
                Share your details and we'll reach out within 30 minutes during business hours.
                No scripts, no pressure—just honest advice tailored to your needs.
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "12px", paddingTop: "2rem", borderTop: "1px solid var(--color-dark-border)" }}>
                <div style={{ fontSize: "0.875rem", fontWeight: 600, color: "var(--color-dark-ink-2)", marginBottom: "8px" }}>
                  Prefer to reach out directly?
                </div>
                <a 
                  href={`tel:${TEL}`} 
                  style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 16px", background: "var(--color-white)", border: "1px solid var(--color-border)", borderRadius: "8px", textDecoration: "none", transition: "all 160ms", color: "var(--color-ink-2)", fontSize: "0.9375rem" }}
                  onMouseOver={(e) => { e.currentTarget.style.borderColor = "var(--color-accent)"; e.currentTarget.style.background = "var(--color-accent-bg)"; }}
                  onMouseOut={(e) => { e.currentTarget.style.borderColor = "var(--color-border)"; e.currentTarget.style.background = "var(--color-white)"; }}
                >
                  <Phone size={18} style={{ color: "var(--color-accent)" }} aria-hidden="true" /> 
                  <span style={{ fontWeight: 500 }}>{TEL_DISPLAY}</span>
                </a>
                <a
                  href={`https://wa.me/${WA_NUMBER}`}
                  style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 16px", background: "var(--color-white)", border: "1px solid var(--color-border)", borderRadius: "8px", textDecoration: "none", transition: "all 160ms", color: "var(--color-ink-2)", fontSize: "0.9375rem" }}
                  onMouseOver={(e) => { e.currentTarget.style.borderColor = "var(--color-wa)"; e.currentTarget.style.background = "#F0FDF4"; }}
                  onMouseOut={(e) => { e.currentTarget.style.borderColor = "var(--color-border)"; e.currentTarget.style.background = "var(--color-white)"; }}
                >
                  <MessageCircle size={18} style={{ color: "var(--color-wa)" }} aria-hidden="true" /> 
                  <span style={{ fontWeight: 500 }}>Chat on WhatsApp</span>
                </a>
                <a 
                  href={`mailto:${EMAIL}`} 
                  style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 16px", background: "var(--color-white)", border: "1px solid var(--color-border)", borderRadius: "8px", textDecoration: "none", transition: "all 160ms", color: "var(--color-ink-2)", fontSize: "0.9375rem" }}
                  onMouseOver={(e) => { e.currentTarget.style.borderColor = "var(--color-accent)"; e.currentTarget.style.background = "var(--color-accent-bg)"; }}
                  onMouseOut={(e) => { e.currentTarget.style.borderColor = "var(--color-border)"; e.currentTarget.style.background = "var(--color-white)"; }}
                >
                  <Mail size={18} style={{ color: "var(--color-accent)" }} aria-hidden="true" /> 
                  <span style={{ fontWeight: 500 }}>{EMAIL}</span>
                </a>
              </div>
            </div>

            <div style={{ background: "var(--color-white)", padding: "clamp(2rem, 4vw, 3rem)", borderRadius: "16px", border: "1px solid var(--color-border)", boxShadow: "0 16px 48px rgba(0,0,0,0.25)" }}>
              <LeadForm insType={insType} setInsType={setInsType} coverAmount={coverAmount} age={age} />
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
