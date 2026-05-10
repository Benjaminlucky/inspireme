import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Cursor from "@/components/ui/Cursor";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import ServicesHero from "@/components/sections/services/ServicesHero";
import ServicesGrid from "@/components/sections/services/ServiceGrid";
import ServiceCTA from "@/components/sections/services/ServiceCTA";

export const metadata = {
  title: "Our Services | Branding, Web, Marketing & More",
  description:
    "InspireMe Media Networks offers branding & design, web development, digital marketing, SEO & SEM, printing, and video production. One agency — six disciplines — one standard of excellence.",
  alternates: { canonical: "https://inspirememedianetworks.com/services" },
  openGraph: {
    title: "Services | InspireMe Media Networks",
    description:
      "Six integrated creative disciplines under one roof in Lagos, Nigeria.",
    url: "https://inspirememedianetworks.com/services",
  },
};

export default function ServicesPage() {
  return (
    <>
      <Cursor />
      <Navbar />
      <main>
        <ServicesHero />
        <ServicesGrid />
        <ServiceCTA service="Creative" />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
