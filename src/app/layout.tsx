import "../index.css";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next"
import ScrollProgressBar from "@/components/ui/ScrollProgressBar";
import { Metadata } from "next";
import { Inter, Outfit, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { DocumentLanguage } from "@/components/providers/DocumentLanguage";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const SITE_URL = "https://www.sunilkarki98.com.np";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Sunil Karki | AI Automation & Full-Stack Engineer",
    template: "%s | Sunil Karki",
  },
  description: "Portfolio of Sunil Karki — AI automation specialist and full-stack engineer building AI agents, n8n workflows, RAG pipelines, and Next.js web apps.",
  keywords: [
    "AI developer", "full stack developer", "n8n automation", "AI chatbot",
    "Next.js developer", "React developer", "Sunil Karki", "Agentic AI",
  ],
  authors: [{ name: "Sunil Karki", url: SITE_URL }],
  creator: "Sunil Karki",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Sunil Karki",
    title: "Sunil Karki | AI Automation & Full-Stack Engineer",
    description: "Portfolio of Sunil Karki — AI automation specialist and full-stack engineer building AI agents, n8n workflows, RAG pipelines, and Next.js web apps.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1024,
        height: 536,
        alt: "Sunil Karki - AI Automation & Full-Stack Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sunil Karki | AI Automation & Full-Stack Engineer",
    description: "Portfolio of Sunil Karki — AI automation specialist and full-stack engineer building AI agents, n8n workflows, RAG pipelines, and Next.js web apps.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: "/mylogo.webp",
    shortcut: "/mylogo.webp",
    apple: "/mylogo.webp",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Sunil Karki",
  url: SITE_URL,
  jobTitle: "Computer Science Engineer",
  description: "Full-stack software engineer and AI automation specialist based in Nepal. Expert in Next.js, n8n workflows, AI chatbot development, and Agentic AI solutions for businesses.",
  knowsAbout: ["AI Automation", "n8n Workflows", "Next.js", "Full Stack Development", "Agentic AI", "RAG Pipelines", "ChatGPT Integration"],
  sameAs: [
    "https://github.com/sunilkarki98",
    "https://linkedin.com/in/suneelkarkee",
    "https://facebook.com/suneelkarkee",
    "https://instagram.com/suneelkarkee"
  ]
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Sunil Karki",
  url: SITE_URL,
  description: "Portfolio of Sunil Karki, an expert in AI automation, AI Chatbot development, n8n low-code workflows, and Full Stack web applications.",
  author: { "@type": "Person", name: "Sunil Karki" },
  inLanguage: ["en", "ne"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${inter.variable} ${outfit.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-bg text-text-primary font-sans antialiased transition-colors duration-300">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <DocumentLanguage />
          <ScrollProgressBar />
          <div id="root">{children}</div>
          <Analytics />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
