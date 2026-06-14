import { Link, useRouter } from "@tanstack/react-router";
import { 
  ShieldCheck, 
  Phone, 
  ChevronDown, 
  User, 
  Lock, 
  X, 
  Heart, 
  Car,
  Eye,
  EyeOff,
  ArrowRight
} from "lucide-react";
import { WA_NUMBER, TEL, TEL_DISPLAY } from "./icons";
import { useState, useEffect, useRef } from "react";
import logoImg from "../assets/images/logo.png";
import { Spinner } from "./Spinner";

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [portalOpen, setPortalOpen] = useState(false);
  const [portalTab, setPortalTab] = useState<"client" | "advisor">("client");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginMsg, setLoginMsg] = useState("");
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMenuOpen(false);
    setDropdownOpen(false);
  }, [router.state.location.pathname]);

  // Focus trap + Escape dismissal for the portal modal
  const portalModalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!portalOpen) return;

    const modal = portalModalRef.current;
    if (!modal) return;

    const focusableSelector = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';
    const focusable = modal.querySelectorAll<HTMLElement>(focusableSelector);
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    first?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPortalOpen(false);
        return;
      }
      if (e.key === "Tab" && focusable.length > 0) {
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [portalOpen]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginLoading(true);
    setLoginMsg("");
    setTimeout(() => {
      setLoginLoading(false);
      if (email.toLowerCase().includes("nkt") || email.toLowerCase().includes("@")) {
        if (portalTab === "advisor") {
          setLoginMsg(`Accessing Advisor Workspace... Redirecting...`);
          sessionStorage.setItem("advisor_logged_in", "true");
          sessionStorage.setItem("advisor_email", email);
          setTimeout(() => {
            setPortalOpen(false);
            setLoginMsg("");
            setEmail("");
            setPassword("");
            router.navigate({ to: "/admin" });
          }, 1000);
        } else {
          setLoginMsg(`Welcome back! Logged in as ${email}. (Demo Session)`);
          setTimeout(() => {
            setPortalOpen(false);
            setLoginMsg("");
            setEmail("");
            setPassword("");
          }, 1500);
        }
      } else {
        setLoginMsg("Invalid credentials. Try using your registered policy email.");
      }
    }, 1200);
  };

  return (
    <header role="banner">
      <nav
        className={`nav${scrolled ? " nav--scrolled" : ""}`}
        aria-label="Main navigation"
      >
        <div className="container">
          <div className="nav__inner">
            {/* Brand — Logo image + wordmark */}
            <Link to="/" className="nav__brand" aria-label="NKT Insurance Solutions — home">
              <img 
                src={logoImg} 
                alt="" 
                aria-hidden="true" 
                style={{ width: "36px", height: "36px", objectFit: "contain", borderRadius: "var(--radius-md)", flexShrink: 0 }} 
              />
              <div className="nav__brand-text">
                <span className="nav__name">NKT Insurance</span>
                <span className="nav__tagline">LIC · Health · Motor</span>
              </div>
            </Link>

            {/* Desktop links */}
            <nav className="nav__links" aria-label="Primary navigation" id="main-nav">
              <div 
                className="nav__item"
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <button
                  type="button"
                  className={`nav__dropdown-toggle nav__link ${dropdownOpen ? "nav__link--active" : ""}`}
                  aria-expanded={dropdownOpen}
                  onClick={() => setDropdownOpen(o => !o)}
                  style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}
                >
                  Insurance Plans <ChevronDown size={13} style={{ transform: dropdownOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 200ms" }} />
                </button>
                <div className={`nav__dropdown-menu${dropdownOpen ? " nav__dropdown-menu--open" : ""}`}>
                  <Link to="/life-insurance" className="nav__dropdown-item" onClick={() => setDropdownOpen(false)}>
                    <div className="nav__dropdown-icon"><ShieldCheck size={15} /></div>
                    <div className="nav__dropdown-content">
                      <span className="nav__dropdown-title">Life Insurance (LIC)</span>
                      <span className="nav__dropdown-desc">Term cover, savings & retirement.</span>
                    </div>
                  </Link>
                  <Link to="/health-insurance" className="nav__dropdown-item" onClick={() => setDropdownOpen(false)}>
                    <div className="nav__dropdown-icon"><Heart size={15} /></div>
                    <div className="nav__dropdown-content">
                      <span className="nav__dropdown-title">Health Insurance</span>
                      <span className="nav__dropdown-desc">Cashless treatment & medical cover.</span>
                    </div>
                  </Link>
                  <Link to="/motor-insurance" className="nav__dropdown-item" onClick={() => setDropdownOpen(false)}>
                    <div className="nav__dropdown-icon"><Car size={15} /></div>
                    <div className="nav__dropdown-content">
                      <span className="nav__dropdown-title">Motor Insurance</span>
                      <span className="nav__dropdown-desc">Quick policies for your car & bike.</span>
                    </div>
                  </Link>
                </div>
              </div>

              <Link to="/claims" className="nav__link" activeProps={{ className: "nav__link nav__link--active" }}>
                Claims
              </Link>
              <Link to="/about" className="nav__link" activeProps={{ className: "nav__link nav__link--active" }}>
                About
              </Link>
              <Link to="/contact" className="nav__link" activeProps={{ className: "nav__link nav__link--active" }}>
                Contact
              </Link>
            </nav>

            {/* Actions — Professional elements: Portal, Get a Quote, Phone */}
            <div className="nav__actions">
              <a
                href={`tel:${TEL}`}
                className="nav__phone"
                aria-label={`Call us at ${TEL_DISPLAY}`}
                id="nav-call"
              >
                <Phone size={13} aria-hidden="true" />
                {TEL_DISPLAY}
              </a>
              
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => setPortalOpen(true)}
                style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}
              >
                <User size={13} /> Portal
              </button>

              <Link
                to="/contact"
                className="btn btn-primary btn-sm"
                style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}
              >
                Get a Quote <ArrowRight size={13} />
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              className="nav__hamburger"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((o) => !o)}
            >
              <span className={`nav__hamburger-bar${menuOpen ? " nav__hamburger-bar--open" : ""}`} />
              <span className={`nav__hamburger-bar${menuOpen ? " nav__hamburger-bar--open" : ""}`} />
              <span className={`nav__hamburger-bar${menuOpen ? " nav__hamburger-bar--open" : ""}`} />
            </button>
          </div>

          {/* Mobile menu */}
          {menuOpen && (
            <nav
              id="mobile-menu"
              className="nav__mobile"
              aria-label="Mobile navigation"
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "2px", padding: "var(--space-2) var(--space-4)" }}>
                <span style={{ fontSize: "0.7rem", fontWeight: 700, textTransform: "uppercase", color: "var(--color-ink-3)", letterSpacing: "0.05em", marginBottom: "4px" }}>
                  Insurance Plans
                </span>
                <Link to="/life-insurance" className="nav__mobile-link" onClick={() => setMenuOpen(false)} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <ShieldCheck size={14} style={{ color: "var(--color-accent)" }} /> Life Insurance (LIC)
                </Link>
                <Link to="/health-insurance" className="nav__mobile-link" onClick={() => setMenuOpen(false)} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <Heart size={14} style={{ color: "var(--color-accent)" }} /> Health Insurance
                </Link>
                <Link to="/motor-insurance" className="nav__mobile-link" onClick={() => setMenuOpen(false)} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <Car size={14} style={{ color: "var(--color-accent)" }} /> Motor Insurance
                </Link>
              </div>

              <div style={{ borderTop: "1px solid var(--color-border)", margin: "8px 0" }} />

              <Link
                to="/claims"
                className="nav__mobile-link"
                onClick={() => setMenuOpen(false)}
              >
                Claims
              </Link>
              <Link
                to="/about"
                className="nav__mobile-link"
                onClick={() => setMenuOpen(false)}
              >
                About
              </Link>
              <Link
                to="/contact"
                className="nav__mobile-link"
                onClick={() => setMenuOpen(false)}
              >
                Contact
              </Link>

              <div className="nav__mobile-ctas" style={{ flexDirection: "column", gap: "10px", marginTop: "12px" }}>
                <button
                  type="button"
                  className="btn btn-outline"
                  style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", height: "42px" }}
                  onClick={() => {
                    setMenuOpen(false);
                    setPortalOpen(true);
                  }}
                >
                  <User size={14} /> Customer Portal
                </button>
                <Link
                  to="/contact"
                  className="btn btn-primary"
                  style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", height: "42px" }}
                  onClick={() => setMenuOpen(false)}
                >
                  Get a Free Quote
                </Link>
                <a
                  href={`tel:${TEL}`}
                  style={{ textAlign: "center", fontSize: "0.85rem", color: "var(--color-ink-2)", fontWeight: 600, paddingBlock: "8px" }}
                >
                  <Phone size={13} style={{ marginRight: "6px" }} /> {TEL_DISPLAY}
                </a>
              </div>
            </nav>
          )}
        </div>
      </nav>

      {/* Portal Dialog Modal */}
      {portalOpen && (
        <div className="portal-modal-overlay" onClick={() => setPortalOpen(false)}>
          <div className="portal-modal" role="dialog" aria-modal="true" aria-labelledby="portal-modal-title" ref={portalModalRef} onClick={(e) => e.stopPropagation()}>
            <button 
              type="button" 
              className="portal-modal__close" 
              onClick={() => setPortalOpen(false)}
              aria-label="Close portal"
            >
              <X size={18} />
            </button>
            
            <div style={{ textAlign: "center", marginBottom: "24px" }}>
              <div style={{ width: "48px", height: "48px", borderRadius: "50%", background: "var(--color-accent-bg)", color: "var(--color-accent)", display: "inline-flex", alignItems: "center", justifyContent: "center", marginBottom: "12px" }}>
                <ShieldCheck size={24} />
              </div>
              <h3 id="portal-modal-title" style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--color-ink)", margin: 0 }}>
                NKT Insurance Portal
              </h3>
              <p style={{ fontSize: "0.78rem", color: "var(--color-ink-3)", marginTop: "4px" }}>
                Access policies, payments, and advisor tools
              </p>
            </div>

            <div style={{ display: "flex", borderBottom: "1px solid var(--color-border)", marginBottom: "20px" }}>
              <button
                type="button"
                style={{
                  flex: 1,
                  padding: "10px",
                  background: "none",
                  border: "none",
                  borderBottom: portalTab === "client" ? "2px solid var(--color-accent)" : "2px solid transparent",
                  color: portalTab === "client" ? "var(--color-accent)" : "var(--color-ink-3)",
                  fontWeight: 600,
                  fontSize: "0.85rem",
                  cursor: "pointer"
                }}
                onClick={() => {
                  setPortalTab("client");
                  setLoginMsg("");
                }}
              >
                Client Portal
              </button>
              <button
                type="button"
                style={{
                  flex: 1,
                  padding: "10px",
                  background: "none",
                  border: "none",
                  borderBottom: portalTab === "advisor" ? "2px solid var(--color-accent)" : "2px solid transparent",
                  color: portalTab === "advisor" ? "var(--color-accent)" : "var(--color-ink-3)",
                  fontWeight: 600,
                  fontSize: "0.85rem",
                  cursor: "pointer"
                }}
                onClick={() => {
                  setPortalTab("advisor");
                  setLoginMsg("");
                }}
              >
                Advisor Login
              </button>
            </div>

            <form onSubmit={handleLogin}>
              <div className="form-group" style={{ marginBottom: "16px" }}>
                <label htmlFor="portal-email" style={{ fontSize: "0.82rem", fontWeight: 600, color: "var(--color-ink)", display: "block", marginBottom: "6px" }}>
                  Email or Policy No.
                </label>
                <div style={{ position: "relative" }}>
                  <span style={{ position: "absolute", left: "12px", top: "16px", color: "var(--color-ink-3)", display: "flex", alignItems: "center" }}>
                    <User size={15} />
                  </span>
                  <input
                    id="portal-email"
                    type="text"
                    className="form-input"
                    placeholder={portalTab === "client" ? "e.g. NKT/10023 or email" : "Advisor ID or email"}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    style={{ paddingLeft: "36px" }}
                  />
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: "20px" }}>
                <label htmlFor="portal-pass" style={{ fontSize: "0.82rem", fontWeight: 600, color: "var(--color-ink)", display: "block", marginBottom: "6px" }}>
                  Password
                </label>
                <div style={{ position: "relative" }}>
                  <span style={{ position: "absolute", left: "12px", top: "16px", color: "var(--color-ink-3)", display: "flex", alignItems: "center" }}>
                    <Lock size={15} />
                  </span>
                  <input
                    id="portal-pass"
                    type={showPassword ? "text" : "password"}
                    className="form-input"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    style={{ paddingLeft: "36px", paddingRight: "36px" }}
                  />
                  <button
                    type="button"
                    style={{ position: "absolute", right: "12px", top: "14px", border: "none", background: "none", color: "var(--color-ink-3)", cursor: "pointer", display: "flex", alignItems: "center" }}
                    onClick={() => setShowPassword(o => !o)}
                  >
                    {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>

              {loginMsg && (
                <div style={{ 
                  padding: "10px 12px", 
                  borderRadius: "6px", 
                  fontSize: "0.78rem", 
                  marginBottom: "16px",
                  background: loginMsg.includes("Welcome") ? "var(--color-accent-bg)" : "oklch(52% 0.180 22 / 0.1)",
                  border: `1px solid ${loginMsg.includes("Welcome") ? "var(--color-accent-line)" : "oklch(52% 0.180 22 / 0.2)"}`,
                  color: loginMsg.includes("Welcome") ? "var(--color-accent)" : "var(--color-error)"
                }}>
                  {loginMsg}
                </div>
              )}

              <button
                type="submit"
                className="btn btn-primary"
                style={{ 
                  width: "100%", 
                  height: "46px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  opacity: loginLoading ? 0.7 : 1,
                  cursor: loginLoading ? "not-allowed" : "pointer"
                }}
                disabled={loginLoading}
              >
                {loginLoading && <Spinner size={16} color="currentColor" />}
                {loginLoading ? "Verifying..." : `Login to ${portalTab === "client" ? "Client Portal" : "Advisor Workspace"}`}
              </button>
            </form>

            <div style={{ marginTop: "16px", textAlign: "center", fontSize: "0.75rem", color: "var(--color-ink-3)" }}>
              <span>Need help? </span>
              <a href={`https://wa.me/${WA_NUMBER}?text=Hi%20NKT%2C%20I%20am%20having%20trouble%20logging%20into%20my%20portal.`} style={{ color: "var(--color-accent)", fontWeight: 600, textDecoration: "none" }}>
                Contact Support
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
