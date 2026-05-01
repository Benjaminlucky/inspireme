import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Cursor from "@/components/ui/Cursor";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import AboutHero from "@/components/sections/about/AboutHero";
import AboutStory from "@/components/sections/about/AboutStory";
import AboutValues from "@/components/sections/about/AboutValues";
import AboutTeam from "@/components/sections/about/AboutTeam";
import AboutStats from "@/components/sections/about/AboutStats";
import AboutCTA from "@/components/sections/about/AboutCTA";

export const metadata = {
  title: "About Us | Our Story, Team & Vision",
  description:
    "Learn about InspireMe Media Networks — Nigeria's premier full-service creative agency. Discover our story, our team, our values, and the vision driving us to build world-class brands.",
  alternates: {
    canonical: "https://inspirememedianetworks.com/about",
  },
  openGraph: {
    title: "About InspireMe Media Networks | We Build Legends",
    description:
      "Founded on the belief that African brands deserve world-class creative. Meet the team behind 200+ brand transformations.",
    url: "https://inspirememedianetworks.com/about",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "InspireMe Media Networks",
  url: "https://inspirememedianetworks.com",
  logo: "https://inspirememedianetworks.com/logo.png",
  description:
    "Full-service creative agency delivering branding, web development, digital marketing, SEO/SEM, printing, and video production.",
  foundingDate: "2017",
  foundingLocation: "Lagos, Nigeria",
  numberOfEmployees: { "@type": "QuantitativeValue", value: 10 },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lagos",
    addressCountry: "NG",
  },
  sameAs: [
    "https://instagram.com/inspirememedia",
    "https://linkedin.com/company/inspirememedianetworks",
    "https://twitter.com/inspiremeng",
  ],
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Cursor />
      <Navbar />

      <main>
        <AboutHero />
        <AboutStory />
        <AboutValues />
        <AboutStats />
        <AboutTeam />
        <AboutCTA />
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}
