import { useState, type FormEvent } from "react";
import { WA_NUMBER } from "./icons";

type FieldErr = { name?: string; phone?: string };

export function LeadForm({ heading = "Request a callback" }: { heading?: string }) {
  const [errors, setErrors] = useState<FieldErr>({});

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const name = String(fd.get("name") || "").trim();
    const phone = String(fd.get("phone") || "").trim();
    const interest = String(fd.get("interest") || "insurance");

    const next: FieldErr = {};
    if (!name) next.name = "Please enter your name";
    if (!phone || phone.replace(/\D/g, "").length < 10)
      next.phone = "Please enter a valid 10-digit number";
    setErrors(next);
    if (Object.keys(next).length) return;

    // Save lead to localStorage for the Admin Panel
    try {
      const existingLeadsStr = localStorage.getItem("nkt_leads");
      const existingLeads = existingLeadsStr ? JSON.parse(existingLeadsStr) : [];
      const newLead = {
        id: "lead_" + Date.now() + "_" + Math.random().toString(36).substring(2, 9),
        name,
        phone,
        email: `${name.toLowerCase().replace(/[^a-z0-9]/g, ".")}@example.com`,
        interest: interest || "not-sure",
        status: "new",
        premium: interest === "life" ? 45000 : interest === "health" ? 18000 : interest === "motor" ? 12000 : 20000,
        notes: `Submitted callback request from website callback form.`,
        createdAt: new Date().toISOString()
      };
      existingLeads.unshift(newLead);
      localStorage.setItem("nkt_leads", JSON.stringify(existingLeads));
    } catch (err) {
      console.error("Error saving lead to localStorage:", err);
    }

    window.location.href = `https://wa.me/${WA_NUMBER}?text=Hi%20NKT%2C%20I%27m%20${encodeURIComponent(
      name,
    )}%20and%20I%27d%20like%20advice%20on%20${encodeURIComponent(interest)}%20insurance.`;
  };

  return (
    <div className="form-card">
      <h3>{heading}</h3>
      <form onSubmit={handleSubmit} noValidate aria-label="Consultation request form">
        <div className="form-group">
          <label htmlFor="name">Your name</label>
          <input
            className="form-input"
            type="text"
            id="name"
            name="name"
            autoComplete="name"
            placeholder="Ramesh Kumar"
            required
            aria-required="true"
            aria-invalid={errors.name ? "true" : undefined}
            aria-describedby="name-helper"
          />
          <span className="form-helper" id="name-helper" aria-live="polite" data-error={errors.name ? "true" : undefined}>
            {errors.name || "\u00A0"}
          </span>
        </div>
        <div className="form-group">
          <label htmlFor="phone">WhatsApp / mobile number</label>
          <input
            className="form-input"
            type="tel"
            id="phone"
            name="phone"
            autoComplete="tel"
            placeholder="+91 98765 43210"
            required
            aria-required="true"
            aria-invalid={errors.phone ? "true" : undefined}
            aria-describedby="phone-helper"
            pattern="[+]?[0-9\s\-]{10,15}"
          />
          <span className="form-helper" id="phone-helper" aria-live="polite" data-error={errors.phone ? "true" : undefined}>
            {errors.phone || "\u00A0"}
          </span>
        </div>
        <div className="form-group">
          <label htmlFor="interest">I'm interested in</label>
          <select className="form-input form-select" id="interest" name="interest" defaultValue="">
            <option value="">Select insurance type</option>
            <option value="life">Life Insurance</option>
            <option value="health">Health Insurance</option>
            <option value="motor">Motor Insurance</option>
            <option value="multiple">Multiple types</option>
            <option value="not-sure">Not sure yet</option>
          </select>
          <span className="form-helper">&nbsp;</span>
        </div>
        <button type="submit" className="btn btn-primary form-submit" aria-label="Submit consultation request">
          Book my free consultation →
        </button>
        <p className="form-note">We'll call or WhatsApp you within 30 minutes during business hours (9 AM – 8 PM).</p>
      </form>
    </div>
  );
}
