"use client";

import { useEffect, useRef, useState } from "react";
import { useModal } from "../../lib/ModalContext";

const SERVICES = [
  "Branding & Design",
  "Web Development",
  "Digital Marketing",
  "SEO & SEM",
  "Printing & Production",
  "Video Production",
];

const BUDGETS = [
  "Under ₦200,000",
  "₦200,000 – ₦500,000",
  "₦500,000 – ₦2,000,000",
  "₦2,000,000 – ₦5,000,000",
  "₦5,000,000+",
  "Let's Discuss",
];

const INITIAL = {
  name: "",
  company: "",
  email: "",
  phone: "",
  services: [],
  budget: "",
  message: "",
};

export default function ContactModal() {
  const { isOpen, closeModal } = useModal();
  const overlayRef = useRef(null);
  const firstInput = useRef(null);

  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [mounted, setMounted] = useState(false);

  // Animate in
  useEffect(() => {
    if (isOpen) {
      const t = setTimeout(() => setMounted(true), 20);
      return () => clearTimeout(t);
    } else {
      Promise.resolve().then(() => setMounted(false));
    }
  }, [isOpen]);

  // Focus first input when open
  useEffect(() => {
    if (isOpen && firstInput.current) {
      setTimeout(() => firstInput.current?.focus(), 350);
    }
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape" && isOpen) closeModal();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, closeModal]);

  // Reset form on close
  useEffect(() => {
    if (!isOpen) {
      setTimeout(() => {
        setForm(INITIAL);
        setErrors({});
        setStatus("idle");
      }, 400);
    }
  }, [isOpen]);

  if (!isOpen && !mounted) return null;

  // ── Field handlers ──
  const set = (key, val) => {
    setForm((prev) => ({ ...prev, [key]: val }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  const toggleService = (svc) => {
    setForm((prev) => ({
      ...prev,
      services: prev.services.includes(svc)
        ? prev.services.filter((s) => s !== svc)
        : [...prev.services, svc],
    }));
    if (errors.services) setErrors((prev) => ({ ...prev, services: "" }));
  };

  // ── Validation ──
  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email";
    if (!form.services.length) e.services = "Select at least one service";
    if (!form.message.trim()) e.message = "Tell us about your project";
    return e;
  };

  // ── Submit ──
  const handleSubmit = async () => {
    const e = validate();
    if (Object.keys(e).length) {
      setErrors(e);
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/contact`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        },
      );
      if (res.ok) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div
      ref={overlayRef}
      onClick={(e) => {
        if (e.target === overlayRef.current) closeModal();
      }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: "var(--z-modal)",
        background: `rgba(0,0,0,${mounted ? 0.88 : 0})`,
        backdropFilter: mounted ? "blur(12px)" : "blur(0px)",
        WebkitBackdropFilter: mounted ? "blur(12px)" : "blur(0px)",
        transition: "background 0.45s ease, backdrop-filter 0.45s ease",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "clamp(16px, 3vw, 40px)",
        overflowY: "auto",
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Contact InspireMe Media Networks"
    >
      {/* Panel */}
      <div
        style={{
          width: "100%",
          maxWidth: "720px",
          background: "var(--color-deep)",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: "8px",
          position: "relative",
          opacity: mounted ? 1 : 0,
          transform: mounted
            ? "translateY(0) scale(1)"
            : "translateY(32px) scale(0.97)",
          transition:
            "opacity 0.45s cubic-bezier(0.16,1,0.3,1), transform 0.45s cubic-bezier(0.16,1,0.3,1)",
          overflow: "hidden",
          maxHeight: "92vh",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Orange top accent */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "2px",
            background:
              "linear-gradient(to right, var(--color-orange), var(--color-orange-soft))",
          }}
        />

        {/* ── Header ── */}
        <div
          style={{
            padding:
              "clamp(28px, 4vw, 44px) clamp(24px, 4vw, 44px) clamp(20px, 3vw, 32px)",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: "16px",
            }}
          >
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  marginBottom: "12px",
                }}
              >
                <span
                  style={{
                    width: "6px",
                    height: "6px",
                    background: "var(--color-orange)",
                    borderRadius: "50%",
                    display: "inline-block",
                    animation: "var(--animate-pulse-dot)",
                  }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-montserrat)",
                    fontSize: "10px",
                    fontWeight: 600,
                    letterSpacing: "0.28em",
                    textTransform: "uppercase",
                    color: "var(--color-orange)",
                  }}
                >
                  Start a Project
                </span>
              </div>

              <h2
                style={{
                  fontFamily: "var(--font-montserrat)",
                  fontSize: "clamp(22px, 3vw, 32px)",
                  fontWeight: 800,
                  color: "#fff",
                  letterSpacing: "-0.03em",
                  lineHeight: 1.1,
                  margin: 0,
                }}
              >
                Let&apos;s Build Something
                <br />
                <span style={{ color: "var(--color-orange)" }}>
                  Extraordinary.
                </span>
              </h2>
            </div>

            {/* Close button */}
            <button
              onClick={closeModal}
              aria-label="Close"
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                border: "1px solid rgba(255,255,255,0.1)",
                background: "transparent",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                color: "rgba(255,255,255,0.4)",
                flexShrink: 0,
                transition: "border-color 0.2s, color 0.2s, background 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--color-orange)";
                e.currentTarget.style.color = "var(--color-orange)";
                e.currentTarget.style.background = "rgba(249,80,6,0.08)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                e.currentTarget.style.color = "rgba(255,255,255,0.4)";
                e.currentTarget.style.background = "transparent";
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* ── Scrollable form body ── */}
        <div style={{ overflowY: "auto", flex: 1 }}>
          {status === "success" ? (
            <SuccessState onClose={closeModal} />
          ) : (
            <div style={{ padding: "clamp(24px, 4vw, 44px)" }}>
              {status === "error" && (
                <div
                  style={{
                    marginBottom: "24px",
                    padding: "14px 18px",
                    background: "rgba(255,60,60,0.08)",
                    border: "1px solid rgba(255,60,60,0.2)",
                    borderRadius: "4px",
                    fontFamily: "var(--font-montserrat)",
                    fontSize: "13px",
                    color: "rgba(255,120,120,0.9)",
                    letterSpacing: "0.01em",
                  }}
                >
                  Something went wrong. Please try again or email us directly at{" "}
                  <a
                    href="mailto:hello@inspirememedianetworks.com"
                    style={{
                      color: "var(--color-orange)",
                      textDecoration: "none",
                    }}
                  >
                    hello@inspirememedianetworks.com
                  </a>
                </div>
              )}

              {/* Row 1 — Name + Company */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "16px",
                  marginBottom: "16px",
                }}
                className="modal-row"
              >
                <Field
                  ref={firstInput}
                  label="Full Name"
                  required
                  value={form.name}
                  onChange={(v) => set("name", v)}
                  error={errors.name}
                  placeholder="John Doe"
                />
                <Field
                  label="Company / Brand"
                  value={form.company}
                  onChange={(v) => set("company", v)}
                  placeholder="Acme Corp (optional)"
                />
              </div>

              {/* Row 2 — Email + Phone */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "16px",
                  marginBottom: "24px",
                }}
                className="modal-row"
              >
                <Field
                  label="Email Address"
                  required
                  type="email"
                  value={form.email}
                  onChange={(v) => set("email", v)}
                  error={errors.email}
                  placeholder="john@company.com"
                />
                <Field
                  label="Phone Number"
                  type="tel"
                  value={form.phone}
                  onChange={(v) => set("phone", v)}
                  placeholder="+234 000 000 0000 (optional)"
                />
              </div>

              {/* Services */}
              <div style={{ marginBottom: "24px" }}>
                <FieldLabel
                  label="Services Needed"
                  required
                  error={errors.services}
                />
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "8px",
                    marginTop: "10px",
                  }}
                >
                  {SERVICES.map((svc) => {
                    const selected = form.services.includes(svc);
                    return (
                      <button
                        key={svc}
                        onClick={() => toggleService(svc)}
                        style={{
                          fontFamily: "var(--font-montserrat)",
                          fontSize: "11px",
                          fontWeight: selected ? 600 : 400,
                          letterSpacing: "0.08em",
                          padding: "8px 16px",
                          borderRadius: "2px",
                          border: `1px solid ${selected ? "var(--color-orange)" : "rgba(255,255,255,0.1)"}`,
                          background: selected
                            ? "rgba(249,80,6,0.12)"
                            : "transparent",
                          color: selected
                            ? "var(--color-orange)"
                            : "rgba(255,255,255,0.4)",
                          cursor: "pointer",
                          transition: "all 0.25s ease",
                        }}
                        onMouseEnter={(e) => {
                          if (!selected) {
                            e.currentTarget.style.borderColor =
                              "rgba(255,255,255,0.25)";
                            e.currentTarget.style.color =
                              "rgba(255,255,255,0.7)";
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (!selected) {
                            e.currentTarget.style.borderColor =
                              "rgba(255,255,255,0.1)";
                            e.currentTarget.style.color =
                              "rgba(255,255,255,0.4)";
                          }
                        }}
                      >
                        {svc}
                      </button>
                    );
                  })}
                </div>
                {errors.services && <ErrorMsg msg={errors.services} />}
              </div>

              {/* Budget */}
              <div style={{ marginBottom: "24px" }}>
                <FieldLabel label="Project Budget" />
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "8px",
                    marginTop: "10px",
                  }}
                >
                  {BUDGETS.map((b) => {
                    const selected = form.budget === b;
                    return (
                      <button
                        key={b}
                        onClick={() => set("budget", selected ? "" : b)}
                        style={{
                          fontFamily: "var(--font-montserrat)",
                          fontSize: "11px",
                          fontWeight: selected ? 600 : 400,
                          letterSpacing: "0.06em",
                          padding: "7px 14px",
                          borderRadius: "2px",
                          border: `1px solid ${selected ? "var(--color-orange)" : "rgba(255,255,255,0.08)"}`,
                          background: selected
                            ? "rgba(249,80,6,0.1)"
                            : "transparent",
                          color: selected
                            ? "var(--color-orange)"
                            : "rgba(255,255,255,0.3)",
                          cursor: "pointer",
                          transition: "all 0.25s ease",
                        }}
                      >
                        {b}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Message */}
              <div style={{ marginBottom: "28px" }}>
                <FieldLabel
                  label="Tell Us About Your Project"
                  required
                  error={errors.message}
                />
                <textarea
                  value={form.message}
                  onChange={(e) => set("message", e.target.value)}
                  placeholder="Describe your project, goals, and timeline..."
                  rows={4}
                  style={{
                    width: "100%",
                    marginTop: "10px",
                    padding: "14px 16px",
                    background: "rgba(255,255,255,0.03)",
                    border: `1px solid ${errors.message ? "rgba(255,80,80,0.4)" : "rgba(255,255,255,0.08)"}`,
                    borderRadius: "4px",
                    color: "#fff",
                    fontFamily: "var(--font-montserrat)",
                    fontSize: "13px",
                    fontWeight: 300,
                    letterSpacing: "0.01em",
                    lineHeight: 1.7,
                    resize: "vertical",
                    outline: "none",
                    transition: "border-color 0.25s ease",
                    boxSizing: "border-box",
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "rgba(249,80,6,0.4)";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = errors.message
                      ? "rgba(255,80,80,0.4)"
                      : "rgba(255,255,255,0.08)";
                  }}
                />
                {errors.message && <ErrorMsg msg={errors.message} />}
              </div>

              {/* Submit */}
              <SubmitButton status={status} onClick={handleSubmit} />

              <p
                style={{
                  fontFamily: "var(--font-montserrat)",
                  fontSize: "11px",
                  fontWeight: 300,
                  color: "rgba(255,255,255,0.18)",
                  textAlign: "center",
                  margin: "16px 0 0",
                  letterSpacing: "0.04em",
                }}
              >
                No commitment. We&apos;ll respond within 24 business hours.
              </p>
            </div>
          )}
        </div>
      </div>

      <style>{`
        textarea::placeholder { color: rgba(255,255,255,0.18); }
        input::placeholder    { color: rgba(255,255,255,0.18); }
        @media (max-width: 600px) {
          .modal-row { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

// ── Sub-components ──

const Field = ({
  label,
  required,
  type = "text",
  value,
  onChange,
  error,
  placeholder,
  ref: inputRef,
}) => (
  <div>
    <FieldLabel label={label} required={required} error={error} />
    <input
      ref={inputRef}
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      style={{
        width: "100%",
        marginTop: "10px",
        padding: "13px 16px",
        background: "rgba(255,255,255,0.03)",
        border: `1px solid ${error ? "rgba(255,80,80,0.4)" : "rgba(255,255,255,0.08)"}`,
        borderRadius: "4px",
        color: "#fff",
        fontFamily: "var(--font-montserrat)",
        fontSize: "13px",
        fontWeight: 300,
        letterSpacing: "0.01em",
        outline: "none",
        transition: "border-color 0.25s ease",
        boxSizing: "border-box",
      }}
      onFocus={(e) => {
        e.target.style.borderColor = "rgba(249,80,6,0.5)";
      }}
      onBlur={(e) => {
        e.target.style.borderColor = error
          ? "rgba(255,80,80,0.4)"
          : "rgba(255,255,255,0.08)";
      }}
    />
    {error && <ErrorMsg msg={error} />}
  </div>
);

const FieldLabel = ({ label, required, error }) => (
  <div
    style={{
      fontFamily: "var(--font-montserrat)",
      fontSize: "10px",
      fontWeight: 600,
      letterSpacing: "0.2em",
      textTransform: "uppercase",
      color: error ? "rgba(255,100,100,0.8)" : "rgba(255,255,255,0.35)",
      display: "flex",
      alignItems: "center",
      gap: "6px",
    }}
  >
    {label}
    {required && (
      <span
        style={{
          color: "var(--color-orange)",
          fontSize: "14px",
          lineHeight: 1,
        }}
      >
        *
      </span>
    )}
  </div>
);

const ErrorMsg = ({ msg }) => (
  <div
    style={{
      fontFamily: "var(--font-montserrat)",
      fontSize: "11px",
      color: "rgba(255,100,100,0.8)",
      marginTop: "6px",
      letterSpacing: "0.02em",
    }}
  >
    {msg}
  </div>
);

function SubmitButton({ status, onClick }) {
  const [hov, setHov] = useState(false);
  const sending = status === "sending";

  return (
    <button
      onClick={onClick}
      disabled={sending}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        width: "100%",
        padding: "18px",
        background: sending
          ? "rgba(249,80,6,0.5)"
          : hov
            ? "var(--color-orange-soft)"
            : "var(--color-orange)",
        border: "none",
        borderRadius: "4px",
        color: "#fff",
        fontFamily: "var(--font-montserrat)",
        fontSize: "11px",
        fontWeight: 700,
        letterSpacing: "0.22em",
        textTransform: "uppercase",
        cursor: sending ? "not-allowed" : "pointer",
        transition:
          "background 0.3s ease, transform 0.2s ease, box-shadow 0.3s ease",
        transform: hov && !sending ? "translateY(-1px)" : "translateY(0)",
        boxShadow: hov && !sending ? "0 12px 40px rgba(249,80,6,0.4)" : "none",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "10px",
      }}
    >
      {sending ? (
        <>
          <SpinnerIcon />
          Sending...
        </>
      ) : (
        <>
          Send Your Brief
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </>
      )}
    </button>
  );
}

function SpinnerIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      style={{ animation: "spin 0.8s linear infinite" }}
    >
      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </svg>
  );
}

function SuccessState({ onClose }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "clamp(48px, 7vw, 80px) clamp(24px, 4vw, 44px)",
        textAlign: "center",
        gap: "24px",
      }}
    >
      {/* Orange check circle */}
      <div
        style={{
          width: "72px",
          height: "72px",
          borderRadius: "50%",
          background: "rgba(249,80,6,0.1)",
          border: "1px solid rgba(249,80,6,0.3)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          animation: "scaleIn 0.5s cubic-bezier(0.16,1,0.3,1) forwards",
        }}
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--color-orange)"
          strokeWidth="2.5"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>

      <div>
        <h3
          style={{
            fontFamily: "var(--font-montserrat)",
            fontSize: "clamp(22px, 3vw, 30px)",
            fontWeight: 800,
            color: "#fff",
            letterSpacing: "-0.03em",
            margin: "0 0 14px",
          }}
        >
          Message Received!
        </h3>
        <p
          style={{
            fontFamily: "var(--font-montserrat)",
            fontSize: "clamp(13px, 1.2vw, 15px)",
            fontWeight: 300,
            color: "rgba(255,255,255,0.4)",
            lineHeight: 1.8,
            margin: "0 0 8px",
            maxWidth: "360px",
            letterSpacing: "0.01em",
          }}
        >
          Thank you for reaching out. We&apos;ve received your brief and our
          team will get back to you within{" "}
          <span style={{ color: "var(--color-orange)", fontWeight: 500 }}>
            24 business hours.
          </span>
        </p>
      </div>

      <button
        onClick={onClose}
        style={{
          fontFamily: "var(--font-montserrat)",
          fontSize: "11px",
          fontWeight: 700,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          padding: "14px 36px",
          background: "var(--color-orange)",
          border: "none",
          borderRadius: "4px",
          color: "#fff",
          cursor: "pointer",
          marginTop: "8px",
          transition: "background 0.3s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "var(--color-orange-soft)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "var(--color-orange)";
        }}
      >
        Back to Site
      </button>

      <style>{`
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.7); }
          to   { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
}
