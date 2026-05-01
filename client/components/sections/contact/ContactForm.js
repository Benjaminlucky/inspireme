"use client";

import { useState } from "react";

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

const HOW = [
  "Google Search",
  "Social Media",
  "Referral",
  "LinkedIn",
  "Word of Mouth",
  "Other",
];

const INITIAL = {
  name: "",
  company: "",
  email: "",
  phone: "",
  services: [],
  budget: "",
  message: "",
  how: "",
};

export default function ContactForm() {
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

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

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email";
    if (!form.services.length) e.services = "Select at least one service";
    if (!form.message.trim()) e.message = "Tell us about your project";
    return e;
  };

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
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") return <SuccessBlock />;

  return (
    <div>
      {status === "error" && (
        <div
          style={{
            marginBottom: "28px",
            padding: "16px 20px",
            background: "rgba(255,60,60,0.07)",
            border: "1px solid rgba(255,60,60,0.18)",
            borderRadius: "4px",
            fontFamily: "var(--font-montserrat)",
            fontSize: "13px",
            color: "rgba(255,120,120,0.9)",
            letterSpacing: "0.01em",
            lineHeight: 1.6,
          }}
        >
          Something went wrong. Please try again or email us at{" "}
          <a
            href="mailto:hello@inspirememedianetworks.com"
            style={{ color: "var(--color-orange)", textDecoration: "none" }}
          >
            hello@inspirememedianetworks.com
          </a>
        </div>
      )}

      {/* Row 1 */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "20px",
          marginBottom: "20px",
        }}
        className="form-row"
      >
        <FormField
          label="Full Name"
          required
          value={form.name}
          onChange={(v) => set("name", v)}
          error={errors.name}
          placeholder="John Doe"
          autoFocus
        />
        <FormField
          label="Company / Brand"
          value={form.company}
          onChange={(v) => set("company", v)}
          placeholder="Acme Corp (optional)"
        />
      </div>

      {/* Row 2 */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "20px",
          marginBottom: "28px",
        }}
        className="form-row"
      >
        <FormField
          label="Email Address"
          required
          type="email"
          value={form.email}
          onChange={(v) => set("email", v)}
          error={errors.email}
          placeholder="john@company.com"
        />
        <FormField
          label="Phone Number"
          type="tel"
          value={form.phone}
          onChange={(v) => set("phone", v)}
          placeholder="+234 000 000 0000 (optional)"
        />
      </div>

      {/* Services */}
      <div style={{ marginBottom: "28px" }}>
        <FormLabel label="Services Needed" required error={errors.services} />
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "10px",
            marginTop: "12px",
          }}
        >
          {SERVICES.map((svc) => (
            <ToggleChip
              key={svc}
              label={svc}
              active={form.services.includes(svc)}
              onClick={() => toggleService(svc)}
            />
          ))}
        </div>
        {errors.services && <ErrorMsg msg={errors.services} />}
      </div>

      {/* Budget */}
      <div style={{ marginBottom: "28px" }}>
        <FormLabel label="Project Budget" />
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "10px",
            marginTop: "12px",
          }}
        >
          {BUDGETS.map((b) => (
            <ToggleChip
              key={b}
              label={b}
              active={form.budget === b}
              onClick={() => set("budget", form.budget === b ? "" : b)}
              small
            />
          ))}
        </div>
      </div>

      {/* Message */}
      <div style={{ marginBottom: "28px" }}>
        <FormLabel
          label="Tell Us About Your Project"
          required
          error={errors.message}
        />
        <textarea
          value={form.message}
          onChange={(e) => set("message", e.target.value)}
          placeholder="Describe your project, goals, timeline, and anything else that's relevant..."
          rows={5}
          style={{
            width: "100%",
            marginTop: "12px",
            padding: "16px 18px",
            background: "rgba(255,255,255,0.03)",
            border: `1px solid ${errors.message ? "rgba(255,80,80,0.4)" : "rgba(255,255,255,0.08)"}`,
            borderRadius: "4px",
            color: "#fff",
            fontFamily: "var(--font-montserrat)",
            fontSize: "14px",
            fontWeight: 300,
            letterSpacing: "0.01em",
            lineHeight: 1.75,
            resize: "vertical",
            outline: "none",
            transition: "border-color 0.25s ease",
            boxSizing: "border-box",
          }}
          onFocus={(e) => {
            e.target.style.borderColor = "rgba(249,80,6,0.5)";
          }}
          onBlur={(e) => {
            e.target.style.borderColor = errors.message
              ? "rgba(255,80,80,0.4)"
              : "rgba(255,255,255,0.08)";
          }}
        />
        {errors.message && <ErrorMsg msg={errors.message} />}
      </div>

      {/* How did you hear */}
      <div style={{ marginBottom: "36px" }}>
        <FormLabel label="How Did You Hear About Us?" />
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "10px",
            marginTop: "12px",
          }}
        >
          {HOW.map((h) => (
            <ToggleChip
              key={h}
              label={h}
              active={form.how === h}
              onClick={() => set("how", form.how === h ? "" : h)}
              small
            />
          ))}
        </div>
      </div>

      {/* Submit */}
      <SubmitBtn status={status} onClick={handleSubmit} />

      <p
        style={{
          fontFamily: "var(--font-montserrat)",
          fontSize: "11px",
          fontWeight: 300,
          color: "rgba(255,255,255,0.18)",
          marginTop: "16px",
          letterSpacing: "0.03em",
          lineHeight: 1.6,
        }}
      >
        No commitment required. We&apos;ll get back to you within 24 business
        hours. Your information is kept strictly confidential.
      </p>

      <style>{`
        textarea::placeholder { color: rgba(255,255,255,0.18); }
        input::placeholder    { color: rgba(255,255,255,0.18); }
        @media (max-width: 600px) {
          .form-row { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

// ── Sub-components ────────────────────────────────────

function FormField({
  label,
  required,
  type = "text",
  value,
  onChange,
  error,
  placeholder,
  autoFocus,
}) {
  return (
    <div>
      <FormLabel label={label} required={required} error={error} />
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoFocus={autoFocus}
        style={{
          width: "100%",
          marginTop: "10px",
          padding: "14px 18px",
          background: "rgba(255,255,255,0.03)",
          border: `1px solid ${error ? "rgba(255,80,80,0.4)" : "rgba(255,255,255,0.08)"}`,
          borderRadius: "4px",
          color: "#fff",
          fontFamily: "var(--font-montserrat)",
          fontSize: "14px",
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
}

function FormLabel({ label, required, error }) {
  return (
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
}

function ErrorMsg({ msg }) {
  return (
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
}

function ToggleChip({ label, active, onClick, small }) {
  const [hov, setHov] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        fontFamily: "var(--font-montserrat)",
        fontSize: small ? "11px" : "12px",
        fontWeight: active ? 600 : 400,
        letterSpacing: "0.06em",
        padding: small ? "7px 14px" : "9px 18px",
        borderRadius: "2px",
        border: `1px solid ${
          active
            ? "var(--color-orange)"
            : hov
              ? "rgba(255,255,255,0.2)"
              : "rgba(255,255,255,0.08)"
        }`,
        background: active ? "rgba(249,80,6,0.1)" : "transparent",
        color: active
          ? "var(--color-orange)"
          : hov
            ? "rgba(255,255,255,0.7)"
            : "rgba(255,255,255,0.35)",
        cursor: "pointer",
        transition: "all 0.22s ease",
      }}
    >
      {label}
    </button>
  );
}

function SubmitBtn({ status, onClick }) {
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
        padding: "20px",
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
          <Spinner /> Sending...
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

function Spinner() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      style={{ animation: "contactSpin 0.8s linear infinite" }}
    >
      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
      <style>{`@keyframes contactSpin { to { transform: rotate(360deg); } }`}</style>
    </svg>
  );
}

function SuccessBlock() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        padding: "clamp(60px, 8vw, 100px) 40px",
        gap: "24px",
      }}
    >
      <div
        style={{
          width: "80px",
          height: "80px",
          borderRadius: "50%",
          background: "rgba(249,80,6,0.08)",
          border: "1px solid rgba(249,80,6,0.25)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          animation: "successPop 0.5s cubic-bezier(0.16,1,0.3,1) forwards",
        }}
      >
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--color-orange)"
          strokeWidth="2.5"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>
      <h3
        style={{
          fontFamily: "var(--font-montserrat)",
          fontSize: "clamp(24px, 3vw, 36px)",
          fontWeight: 800,
          color: "#fff",
          letterSpacing: "-0.03em",
          margin: 0,
        }}
      >
        Message Received!
      </h3>
      <p
        style={{
          fontFamily: "var(--font-montserrat)",
          fontSize: "clamp(14px, 1.3vw, 16px)",
          fontWeight: 300,
          color: "rgba(255,255,255,0.4)",
          lineHeight: 1.8,
          maxWidth: "400px",
          margin: 0,
          letterSpacing: "0.01em",
        }}
      >
        Thank you for reaching out. Our team will review your brief and get back
        to you within{" "}
        <span style={{ color: "var(--color-orange)", fontWeight: 500 }}>
          24 business hours.
        </span>
      </p>
      <style>{`
        @keyframes successPop {
          from { opacity: 0; transform: scale(0.7); }
          to   { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
}
