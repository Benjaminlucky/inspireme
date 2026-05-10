import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Cursor from "@/components/ui/Cursor";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import CaseStudyHero from "@/components/sections/portfolio/CaseStudyHero";
import CaseStudyBody from "@/components/sections/portfolio/CaseStudyBody";
import { PROJECTS } from "@/lib/portfolio-data";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.client} — ${project.title} | InspireMe Media Networks`,
    description: `${project.headline} Result: ${project.result}.`,
    alternates: {
      canonical: `https://inspirememedianetworks.com/portfolio/${project.slug}`,
    },
    openGraph: {
      title: `${project.client} — ${project.title}`,
      description: project.headline,
      url: `https://inspirememedianetworks.com/portfolio/${project.slug}`,
    },
  };
}

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  const currentIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const next = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.headline,
    creator: {
      "@type": "Organization",
      name: "InspireMe Media Networks",
      url: "https://inspirememedianetworks.com",
    },
    dateCreated: project.year,
    url: `https://inspirememedianetworks.com/portfolio/${project.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Cursor />
      <Navbar />
      <main>
        <CaseStudyHero project={project} />
        <CaseStudyBody project={project} next={next} />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
