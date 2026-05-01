import Cursor from "@/components/ui/Cursor";
import Loader from "@/components/ui/Loader";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import LogoBar from "@/components/sections/LogoBar";
import Philosophy from "@/components/sections/Philosophy";
import Services from "@/components/sections/Services";
import Portfolio from "@/components/sections/Portfolio";
import Stats from "@/components/sections/Stats";
import Testimonials from "@/components/sections/Testimonials";
import Process from "@/components/sections/Process";
import CTABanner from "@/components/sections/CTABanner";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

export default function HomePage() {
  return (
    <>
      <Cursor />
      <Loader />
      <Navbar />
      <main>
        <Hero />
        <LogoBar />
        <Philosophy />
        <Services />
        <Portfolio />
        <Stats />
        <Testimonials />
        <Process />
        <CTABanner />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
