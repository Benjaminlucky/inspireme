import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Cursor from "@/components/ui/Cursor";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import ServicePageHero from "@/components/sections/services/ServicePageHero";
import ServiceFeatures from "@/components/sections/services/ServiceFeatures";
import ServiceFAQ from "@/components/sections/services/ServiceFAQ";
import ServiceCTA from "@/components/sections/services/ServiceCTA";
import { MARKETING_DATA } from "@/lib/service-page-data";

export const metadata = {
  title: MARKETING_DATA.meta.title,
  description: MARKETING_DATA.meta.description,
  alternates: { canonical: MARKETING_DATA.meta.canonical },
  openGraph: {
    title: MARKETING_DATA.meta.title,
    description: MARKETING_DATA.meta.description,
    url: MARKETING_DATA.meta.canonical,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Digital Marketing",
  provider: {
    "@type": "Organization",
    name: "InspireMe Media Networks",
    url: "https://inspirememedianetworks.com",
  },
  areaServed: { "@type": "Country", name: "Nigeria" },
  description: MARKETING_DATA.meta.description,
  url: MARKETING_DATA.meta.canonical,
};

export default function MarketingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Cursor />
      <Navbar />
      <main>
        <ServicePageHero {...MARKETING_DATA.hero} />
        <ServiceFeatures
          features={MARKETING_DATA.features}
          note="Nigeria has over 100 million internet users. Brands that fail to build strategic digital presence today are handing their market share to competitors. We fix that."
        />
        <ServiceFAQ faqs={MARKETING_DATA.faqs} />
        <ServiceCTA service={MARKETING_DATA.ctaService} />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
