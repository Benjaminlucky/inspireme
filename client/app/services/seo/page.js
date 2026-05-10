import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Cursor from "@/components/ui/Cursor";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import ServicePageHero from "@/components/sections/services/ServicePageHero";
import ServiceFeatures from "@/components/sections/services/ServiceFeatures";
import ServiceFAQ from "@/components/sections/services/ServiceFAQ";
import ServiceCTA from "@/components/sections/services/ServiceCTA";
import { SEO_DATA } from "@/lib/service-page-data";

export const metadata = {
  title: SEO_DATA.meta.title,
  description: SEO_DATA.meta.description,
  alternates: { canonical: SEO_DATA.meta.canonical },
  openGraph: {
    title: SEO_DATA.meta.title,
    description: SEO_DATA.meta.description,
    url: SEO_DATA.meta.canonical,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "SEO & SEM",
  provider: {
    "@type": "Organization",
    name: "InspireMe Media Networks",
    url: "https://inspirememedianetworks.com",
  },
  areaServed: { "@type": "Country", name: "Nigeria" },
  description: SEO_DATA.meta.description,
  url: SEO_DATA.meta.canonical,
};

export default function SEOPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Cursor />
      <Navbar />
      <main>
        <ServicePageHero {...SEO_DATA.hero} />
        <ServiceFeatures
          features={SEO_DATA.features}
          note="68% of all online experiences begin with a search engine. 75% of users never scroll past the first page. We get you to page one — and keep you there."
        />
        <ServiceFAQ faqs={SEO_DATA.faqs} />
        <ServiceCTA service={SEO_DATA.ctaService} />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
