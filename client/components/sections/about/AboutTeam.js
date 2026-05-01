"use client";

import { useEffect, useRef, useState } from "react";

const TEAM = [
  {
    name: "Lucky Benjamin",
    role: "Founder & Creative Director",
    bio: "The vision behind InspireMe. With 8+ years in branding and digital strategy, Lucky built the agency on one belief: every brand has a story powerful enough to reshape its market.",
    initials: "LO",
    gradient: "linear-gradient(135deg, #f95006 0%, #cc2200 100%)",
    linkedin: "#",
  },
  {
    name: "Amara Obi",
    role: "Head of Design",
    bio: "A visual storyteller with an eye for the extraordinary. Amara leads the design team with a philosophy that great design should feel inevitable — like it couldn't have been any other way.",
    initials: "AO",
    gradient: "linear-gradient(135deg, #cc2200 0%, #f95006 100%)",
    linkedin: "#",
  },
  {
    name: "Chidi Eze",
    role: "Lead Developer",
    bio: "The architect of our digital products. Chidi obsesses over performance, accessibility, and code that's as elegant as the designs it brings to life.",
    initials: "CE",
    gradient: "linear-gradient(135deg, #f95006 0%, #ff7340 100%)",
    linkedin: "#",
  },
  {
    name: "Ngozi Adeyemi",
    role: "Head of Marketing",
    bio: "A strategist and storyteller. Ngozi leads campaigns that don't just reach audiences — they move them. Her data-driven approach delivers results that speak for themselves.",
    initials: "NA",
    gradient: "linear-gradient(135deg, #ff4400 0%, #f95006 100%)",
    linkedin: "#",
  },
  {
    name: "Emeka Nwachukwu",
    role: "Video Production Lead",
    bio: "A filmmaker first, agency professional second. Emeka brings cinematic sensibility to every frame — turning brand stories into visual experiences audiences remember.",
    initials: "EN",
    gradient: "linear-gradient(135deg, #f95006 0%, #aa1800 100%)",
    linkedin: "#",
  },
  {
    name: "Blessing Okafor",
    role: "SEO & SEM Strategist",
    bio: "Search is where intent meets opportunity. Blessing engineers visibility for brands that deserve to be found — combining technical SEO with precision paid campaigns.",
    initials: "BO",
    gradient: "linear-gradient(135deg, #cc3300 0%, #f95006 100%)",
    linkedin: "#",
  },
];

export default function AboutTeam() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.06 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        background: "#000",
        padding: "clamp(80px, 10vw, 140px) clamp(24px, 5vw, 80px)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div style={{ maxWidth: "var(--max-w-site)", margin: "0 auto" }}>
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "32px",
            marginBottom: "clamp(52px, 7vw, 80px)",
          }}
        >
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "14px",
                marginBottom: "28px",
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(24px)",
                transition:
                  "opacity 1s ease 0.1s, transform 1s cubic-bezier(0.16,1,0.3,1) 0.1s",
              }}
            >
              <div
                style={{
                  width: visible ? "32px" : "0px",
                  height: "1px",
                  background: "var(--color-orange)",
                  transition: "width 0.9s ease 0.3s",
                }}
              />
              <span
                style={{
                  fontFamily: "var(--font-montserrat)",
                  fontSize: "10px",
                  fontWeight: 600,
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                  color: "var(--color-orange)",
                }}
              >
                Our Team
              </span>
            </div>

            <h2
              style={{
                fontFamily: "var(--font-montserrat)",
                margin: 0,
                lineHeight: 0.9,
                letterSpacing: "-0.04em",
              }}
            >
              <span
                style={{
                  display: "block",
                  fontSize: "clamp(36px, 5.5vw, 78px)",
                  fontWeight: 200,
                  color: "rgba(255,255,255,0.45)",
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(32px)",
                  transition:
                    "opacity 1.1s cubic-bezier(0.16,1,0.3,1) 0.2s, transform 1.1s cubic-bezier(0.16,1,0.3,1) 0.2s",
                }}
              >
                The Minds Behind
              </span>
              <span
                style={{
                  display: "block",
                  fontSize: "clamp(36px, 5.5vw, 78px)",
                  fontWeight: 900,
                  color: "#fff",
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(32px)",
                  transition:
                    "opacity 1.1s cubic-bezier(0.16,1,0.3,1) 0.32s, transform 1.1s cubic-bezier(0.16,1,0.3,1) 0.32s",
                }}
              >
                the <span style={{ color: "var(--color-orange)" }}>Magic.</span>
              </span>
            </h2>
          </div>

          <p
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "clamp(13px, 1.2vw, 15px)",
              fontWeight: 300,
              color: "rgba(255,255,255,0.28)",
              lineHeight: 1.85,
              maxWidth: "280px",
              margin: 0,
              letterSpacing: "0.01em",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(24px)",
              transition:
                "opacity 1s ease 0.4s, transform 1s cubic-bezier(0.16,1,0.3,1) 0.4s",
            }}
          >
            A multidisciplinary team united by craft, driven by results, and
            committed to making every client brand impossible to ignore.
          </p>
        </div>

        {/* Team grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "2px",
            background: "rgba(255,255,255,0.04)",
          }}
          className="team-grid"
        >
          {TEAM.map((member, i) => (
            <TeamCard
              key={member.name}
              member={member}
              delay={0.05 + i * 0.08}
              visible={visible}
            />
          ))}
        </div>

        {/* Hiring banner */}
        <div
          style={{
            marginTop: "2px",
            padding: "clamp(32px, 4vw, 48px)",
            background: "var(--color-surface)",
            border: "1px solid rgba(255,255,255,0.06)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "24px",
            opacity: visible ? 1 : 0,
            transition: "opacity 1s ease 0.7s",
          }}
        >
          <div>
            <div
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "10px",
                fontWeight: 700,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "var(--color-orange)",
                marginBottom: "8px",
                opacity: 0.7,
              }}
            >
              We&apos;re Growing
            </div>
            <h3
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "clamp(18px, 2.5vw, 28px)",
                fontWeight: 800,
                color: "#fff",
                letterSpacing: "-0.02em",
                margin: 0,
              }}
            >
              Interested in joining the team?
            </h3>
          </div>
          <a
            href="mailto:careers@inspirememedianetworks.com"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              fontFamily: "var(--font-montserrat)",
              fontSize: "10px",
              fontWeight: 700,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "var(--color-orange)",
              textDecoration: "none",
              border: "1px solid rgba(249,80,6,0.3)",
              padding: "14px 28px",
              borderRadius: "2px",
              transition: "background 0.25s ease, border-color 0.25s ease",
              whiteSpace: "nowrap",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(249,80,6,0.08)";
              e.currentTarget.style.borderColor = "var(--color-orange)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.borderColor = "rgba(249,80,6,0.3)";
            }}
          >
            View Open Roles
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .team-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 540px) {
          .team-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

function TeamCard({ member, delay, visible }) {
  const [hov, setHov] = useState(false);

  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        padding: "clamp(32px, 4vw, 48px) clamp(28px, 3.5vw, 40px)",
        background: hov ? "rgba(249,80,6,0.04)" : "var(--color-surface)",
        position: "relative",
        overflow: "hidden",
        transition: "background 0.4s ease",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transitionProperty: "opacity, transform, background",
        transitionDuration: `0.9s, 0.9s, 0.4s`,
        transitionTimingFunction: `cubic-bezier(0.16,1,0.3,1), cubic-bezier(0.16,1,0.3,1), ease`,
        transitionDelay: `${delay}s, ${delay}s, 0s`,
      }}
    >
      {/* Orange top line */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "2px",
          background: "var(--color-orange)",
          transform: hov ? "scaleX(1)" : "scaleX(0)",
          transformOrigin: "left",
          transition: "transform 0.45s cubic-bezier(0.16,1,0.3,1)",
        }}
      />

      {/* Avatar */}
      <div
        style={{
          width: "64px",
          height: "64px",
          borderRadius: "50%",
          background: member.gradient,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "var(--font-montserrat)",
          fontSize: "20px",
          fontWeight: 800,
          color: "#fff",
          marginBottom: "20px",
          letterSpacing: "-0.02em",
          flexShrink: 0,
          transition: "transform 0.3s ease",
          transform: hov ? "scale(1.05)" : "scale(1)",
        }}
      >
        {member.initials}
      </div>

      {/* Name */}
      <div
        style={{
          fontFamily: "var(--font-montserrat)",
          fontSize: "clamp(16px, 1.8vw, 20px)",
          fontWeight: 800,
          color: hov ? "#fff" : "rgba(255,255,255,0.9)",
          letterSpacing: "-0.02em",
          lineHeight: 1.15,
          marginBottom: "6px",
          transition: "color 0.3s ease",
        }}
      >
        {member.name}
      </div>

      {/* Role */}
      <div
        style={{
          fontFamily: "var(--font-montserrat)",
          fontSize: "11px",
          fontWeight: 600,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: "var(--color-orange)",
          marginBottom: "20px",
          opacity: 0.75,
        }}
      >
        {member.role}
      </div>

      {/* Bio — slides in on hover */}
      <div
        style={{
          overflow: "hidden",
          maxHeight: hov ? "200px" : "0px",
          opacity: hov ? 1 : 0,
          transition:
            "max-height 0.5s cubic-bezier(0.16,1,0.3,1), opacity 0.4s ease",
          marginBottom: hov ? "20px" : "0",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-montserrat)",
            fontSize: "clamp(12px, 1vw, 14px)",
            fontWeight: 300,
            color: "rgba(255,255,255,0.4)",
            lineHeight: 1.8,
            margin: 0,
            letterSpacing: "0.01em",
          }}
        >
          {member.bio}
        </p>
      </div>

      {/* LinkedIn */}
      <a
        href={member.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => e.stopPropagation()}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          fontFamily: "var(--font-montserrat)",
          fontSize: "10px",
          fontWeight: 600,
          letterSpacing: "0.16em",
          textTransform: "uppercase",
          color: hov ? "var(--color-orange)" : "rgba(255,255,255,0.2)",
          textDecoration: "none",
          transition: "color 0.3s ease",
        }}
      >
        LinkedIn
        <svg
          width="10"
          height="10"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        >
          <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
        </svg>
      </a>
    </div>
  );
}
