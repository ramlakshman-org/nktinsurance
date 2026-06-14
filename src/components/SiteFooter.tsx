import { Link } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";
import { WhatsAppIcon, PhoneIcon, MailIcon, TEL, TEL_DISPLAY, WA_NUMBER, EMAIL } from "./icons";
import logoImg from "../assets/images/logo.png";

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  const plans = [
    { label: "Life Insurance", to: "/life-insurance" },
    { label: "Health Insurance", to: "/health-insurance" },
    { label: "Motor Insurance", to: "/motor-insurance" },
    { label: "All Insurance Plans", to: "/services" },
    { label: "Claims Support", to: "/claims" },
  ];

  const company = [
    { label: "About NKT", to: "/about" },
    { label: "Insurance Plans", to: "/services" },
    { label: "Claims Support", to: "/claims" },
    { label: "Contact Us", to: "/contact" },
  ];

  return (
    <footer className="footer" role="contentinfo" id="contact">
      <div className="container">
        <div className="footer__grid">

          {/* Brand + statement + contact */}
          <div className="footer__brand">
            <div className="footer__brand-name" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <img 
                src={logoImg} 
                alt="" 
                aria-hidden="true" 
                style={{ width: "24px", height: "24px", objectFit: "contain", borderRadius: "4px", flexShrink: 0 }} 
              />
              NKT Insurance Solutions
            </div>
            <p className="footer__brand-statement">
              Your trusted partner for Life, Health &amp; Motor Insurance.
              Expert advice, transparent recommendations, and lifelong support
              for Indian families.
            </p>
            <div className="footer__contacts">
              <a href={`tel:${TEL}`} className="footer__contact" aria-label={`Call ${TEL_DISPLAY}`}>
                <PhoneIcon size={14} />
                {TEL_DISPLAY}
              </a>
              <a
                href={`https://wa.me/${WA_NUMBER}`}
                className="footer__contact"
                aria-label="Chat on WhatsApp"
              >
                <WhatsAppIcon size={14} />
                WhatsApp
              </a>
              <a href={`mailto:${EMAIL}`} className="footer__contact" aria-label={`Email ${EMAIL}`}>
                <MailIcon size={14} />
                {EMAIL}
              </a>
            </div>
          </div>

          {/* Insurance plans nav */}
          <nav className="footer__col" aria-label="Insurance plans">
            <div className="footer__col-title">Plans</div>
            <div className="footer__links">
              {plans.map(({ label, to }) => (
                <Link key={label} to={to} className="footer__link">{label}</Link>
              ))}
            </div>
          </nav>

          {/* Company nav */}
          <nav className="footer__col" aria-label="Company links">
            <div className="footer__col-title">Company</div>
            <div className="footer__links">
              {company.map(({ label, to }) => (
                <Link key={label} to={to} className="footer__link">{label}</Link>
              ))}
            </div>
          </nav>

        </div>

        {/* Bottom bar */}
        <div className="footer__bottom">
          <span className="footer__copy">
            © {currentYear} NKT Insurance Solutions · India
          </span>
          <span className="footer__irdai">
            IRDAI Licensed · Mon–Sat 9 AM–8 PM
          </span>
        </div>
      </div>
    </footer>
  );
}
