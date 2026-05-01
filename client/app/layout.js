import { Syne, Outfit, Montserrat } from "next/font/google";
import "./globals.css";
import { ModalProvider } from "../lib/ModalContext";
import ContactModal from "@/components/layout/ContactModal";

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
  preload: true,
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
  display: "swap",
  preload: true,
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-montserrat",
  display: "swap",
  preload: true,
});

export const metadata = {
  metadataBase: new URL("https://inspirememedianetworks.com"),
  title: {
    template: "%s | InspireMe Media Networks",
    default: "InspireMe Media Networks | We Build Brands That Can't Be Ignored",
  },
  description:
    "InspireMe Media Networks is a full-service creative agency in Nigeria delivering world-class branding, web development, digital marketing, SEO/SEM, printing, and video production.",
  keywords: [
    "creative agency Nigeria",
    "branding agency Lagos",
    "web development Nigeria",
    "digital marketing Nigeria",
    "SEO SEM agency Nigeria",
    "video production Lagos",
    "printing services Nigeria",
    "InspireMe Media Networks",
  ],
  authors: [{ name: "InspireMe Media Networks" }],
  creator: "InspireMe Media Networks",
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: "https://inspirememedianetworks.com",
    siteName: "InspireMe Media Networks",
    title: "InspireMe Media Networks | We Build Brands That Can't Be Ignored",
    description:
      "Full-service creative agency delivering world-class branding, web development, digital marketing, SEO/SEM, printing, and video production.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "InspireMe Media Networks",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@inspiremeng",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://inspirememedianetworks.com",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${outfit.variable} ${montserrat.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="bg-black text-[var(--color-text)] overflow-x-hidden">
        <ModalProvider>
          {children}
          <ContactModal />
        </ModalProvider>
      </body>
    </html>
  );
}
