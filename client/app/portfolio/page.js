import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Cursor from "@/components/ui/Cursor";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import PortfolioHero from "@/components/sections/portfolio/PortfolioHero";
import PortfolioGrid from "@/components/sections/portfolio/PortfolioGrid";
import ServiceCTA from "@/components/sections/services/ServiceCTA";

export const metadata = {
  title: "Our Portfolio | 200+ Brand Transformations",
  description:
    "Explore InspireMe Media Networks' portfolio — branding, web development, digital marketing, video, and print projects for leading Nigerian brands.",
  alternates: { canonical: "https://inspirememedianetworks.com/portfolio" },
  openGraph: {
    title: "Portfolio | InspireMe Media Networks",
    description:
      "Projects that prove what words can't. 200+ brands transformed across Nigeria.",
    url: "https://inspirememedianetworks.com/portfolio",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "InspireMe Media Networks Portfolio",
  description:
    "A curated selection of brand transformations across branding, web development, digital marketing, video production, and print.",
  url: "https://inspirememedianetworks.com/portfolio",
  provider: {
    "@type": "Organization",
    name: "InspireMe Media Networks",
    url: "https://inspirememedianetworks.com",
  },
};

export default function PortfolioPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Cursor />
      <Navbar />
      <main>
        <PortfolioHero />
        <PortfolioGrid />
        <ServiceCTA service="Creative" />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
