import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Cursor from "@/components/ui/Cursor";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import ContactHero from "@/components/sections/contact/ContactHero";
import ContactForm from "@/components/sections/contact/ContactForm";
import ContactInfo from "@/components/sections/contact/ContactInfo";
import ContactEngagement from "@/components/sections/contact/ContactEngagement";

export const metadata = {
  title: "Contact Us | Start a Project",
  description:
    "Get in touch with InspireMe Media Networks. Start a branding, web development, digital marketing, SEO, video, or print project. Free consultation available.",
  alternates: {
    canonical: "https://inspirememedianetworks.com/contact",
  },
  openGraph: {
    title: "Contact InspireMe Media Networks | Start a Project Today",
    description:
      "Reach out to Nigeria's leading creative agency. Schedule a free strategy call or send us your brief.",
    url: "https://inspirememedianetworks.com/contact",
  },
};

// JSON-LD LocalBusiness schema
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "InspireMe Media Networks",
  description:
    "Full-service creative agency delivering branding, web development, digital marketing, SEO/SEM, printing, and video production.",
  url: "https://inspirememedianetworks.com",
  telephone: "+2349021359415",
  email: "hello@inspirememedianetworks.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lagos",
    addressCountry: "NG",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday"],
      opens: "10:00",
      closes: "14:00",
    },
  ],
  sameAs: [
    "https://instagram.com/inspirememedia",
    "https://linkedin.com/company/inspirememedianetworks",
    "https://twitter.com/inspiremeng",
    "https://youtube.com/@inspirememedia",
  ],
};

export default function ContactPage() {
  return (
    <>
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Cursor />
      <Navbar />

      <main>
        {/* Hero */}
        <ContactHero />

        {/* Form + Info — two column layout */}
        <section
          style={{
            background: "#000",
            padding: "clamp(60px, 8vw, 100px) clamp(24px, 5vw, 80px)",
          }}
        >
          <div
            style={{
              maxWidth: "var(--max-w-site)",
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: "1.4fr 1fr",
              gap: "clamp(40px, 6vw, 80px)",
              alignItems: "start",
            }}
            className="contact-grid"
          >
            {/* Left — Form */}
            <div>
              <div
                style={{
                  fontFamily: "var(--font-montserrat)",
                  fontSize: "10px",
                  fontWeight: 600,
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                  color: "var(--color-orange)",
                  marginBottom: "28px",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                }}
              >
                <div
                  style={{
                    width: "24px",
                    height: "1px",
                    background: "var(--color-orange)",
                  }}
                />
                Send Your Brief
              </div>
              <ContactForm />
            </div>

            {/* Right — Info */}
            <div>
              <div
                style={{
                  fontFamily: "var(--font-montserrat)",
                  fontSize: "10px",
                  fontWeight: 600,
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                  color: "var(--color-orange)",
                  marginBottom: "28px",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                }}
              >
                <div
                  style={{
                    width: "24px",
                    height: "1px",
                    background: "var(--color-orange)",
                  }}
                />
                Contact Details
              </div>
              <ContactInfo />
            </div>
          </div>
        </section>

        {/* Engagement type cards */}
        <ContactEngagement />
      </main>

      <Footer />
      <WhatsAppButton />

      <style>{`
        @media (max-width: 900px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </>
  );
}
