import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Cursor from "@/components/ui/Cursor";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import ServicePageHero from "@/components/sections/services/ServicePageHero";
import ServiceFeatures from "@/components/sections/services/ServiceFeatures";
import ServiceFAQ from "@/components/sections/services/ServiceFAQ";
import ServiceCTA from "@/components/sections/services/ServiceCTA";
import { BRANDING_DATA } from "@/lib/service-page-data";

export const metadata = {
  title: BRANDING_DATA.meta.title,
  description: BRANDING_DATA.meta.description,
  alternates: { canonical: BRANDING_DATA.meta.canonical },
  openGraph: {
    title: BRANDING_DATA.meta.title,
    description: BRANDING_DATA.meta.description,
    url: BRANDING_DATA.meta.canonical,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Branding & Design",
  provider: {
    "@type": "Organization",
    name: "InspireMe Media Networks",
    url: "https://inspirememedianetworks.com",
  },
  areaServed: { "@type": "Country", name: "Nigeria" },
  description: BRANDING_DATA.meta.description,
  url: BRANDING_DATA.meta.canonical,
};

export default function BrandingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Cursor />
      <Navbar />
      <main>
        <ServicePageHero {...BRANDING_DATA.hero} />
        <ServiceFeatures
          features={BRANDING_DATA.features}
          note="Every branding engagement begins with a discovery workshop. We don't pick up a brush until we understand your market, your audience, and your competitive edge."
        />
        <ServiceFAQ faqs={BRANDING_DATA.faqs} />
        <ServiceCTA service={BRANDING_DATA.ctaService} />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
