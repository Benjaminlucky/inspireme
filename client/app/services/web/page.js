import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Cursor from "@/components/ui/Cursor";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import ServicePageHero from "@/components/sections/services/ServicePageHero";
import ServiceFeatures from "@/components/sections/services/ServiceFeatures";
import ServiceFAQ from "@/components/sections/services/ServiceFAQ";
import ServiceCTA from "@/components/sections/services/ServiceCTA";
import { WEB_DATA } from "@/lib/service-page-data";

export const metadata = {
  title: WEB_DATA.meta.title,
  description: WEB_DATA.meta.description,
  alternates: { canonical: WEB_DATA.meta.canonical },
  openGraph: {
    title: WEB_DATA.meta.title,
    description: WEB_DATA.meta.description,
    url: WEB_DATA.meta.canonical,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Web Development",
  provider: {
    "@type": "Organization",
    name: "InspireMe Media Networks",
    url: "https://inspirememedianetworks.com",
  },
  areaServed: { "@type": "Country", name: "Nigeria" },
  description: WEB_DATA.meta.description,
  url: WEB_DATA.meta.canonical,
};

export default function WebPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Cursor />
      <Navbar />
      <main>
        <ServicePageHero {...WEB_DATA.hero} />
        <ServiceFeatures
          features={WEB_DATA.features}
          note="We build with React, Next.js, Node.js, PHP, and modern CMS platforms. Every project is built mobile-first, performance-optimised, and designed to convert."
        />
        <ServiceFAQ faqs={WEB_DATA.faqs} />
        <ServiceCTA service={WEB_DATA.ctaService} />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
