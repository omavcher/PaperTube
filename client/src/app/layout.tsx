import type { Metadata, Viewport } from "next";
import { Providers } from "./providers";
import "./globals.css";
import "katex/dist/katex.min.css";
import Script from "next/script";
import { generateOrganizationSchema } from "@/lib/schema-generators";
import { SchemaMarkup } from "@/components/SchemaMarkup";

// Separate viewport export (Next.js 14+ standard)
export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://paperxify.com"),

  title: {
    default: "YouTube to Notes AI & Free AI Study Suite | Paperxify",
    template: "%s | Paperxify",
  },

  description:
    "Convert YouTube videos into structured study notes, PDFs, flashcards, quizzes, and slide decks in seconds. Free AI YouTube note taker & NoteGPT alternative.",

  keywords: [
    "ai notes maker",
    "yt to ai notes",
    "ai notes making",
    "ai pdf generator",
    "youtube ai notes generator",
    "youtube to notes",
    "youtube video to notes",
    "youtube summarizer",
    "youtube to notes ai",
    "ai youtube note taker",
    "youtube transcript to notes",
    "turn youtube into notes",
    "notegpt alternative",
    "mindgrasp alternative",
    "Paperxify",
  ],

  authors: [{ name: "Om Avcher", url: "https://paperxify.com/about" }],
  creator: "Om Avcher",
  publisher: "Paperxify",
  category: "Education & Productivity",
  applicationName: "Paperxify",

  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://paperxify.com",
    title: "YouTube to Notes AI & Free AI Study Suite | Paperxify",
    description:
      "Turn any YouTube lecture into structured AI notes, PDFs, flashcards, and quizzes in seconds. Free NoteGPT alternative for students.",
    siteName: "Paperxify",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Paperxify - YouTube to Notes AI & Study Suite",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "YouTube to Notes AI & Free AI Study Suite | Paperxify",
    description:
      "Transform any YouTube video into beautiful PDF study notes, quizzes, and flashcards instantly.",
    images: ["/og-image.jpg"],
    creator: "@omAvcher",
  },

  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://paperxify.com/#website",
        "url": "https://paperxify.com",
        "name": "Paperxify",
        "description": "Convert YouTube Videos to Notes, Flashcards, Quizzes & PDF instantly.",
        "publisher": {
          "@id": "https://paperxify.com/#organization"
        },
        "potentialAction": [{
          "@type": "SearchAction",
          "target": {
            "@type": "EntryPoint",
            "urlTemplate": "https://paperxify.com/notes?q={search_term_string}"
          },
          "query-input": "required name=search_term_string"
        }]
      },
      {
        "@type": "Organization",
        "@id": "https://paperxify.com/#organization",
        "name": "Paperxify",
        "url": "https://paperxify.com",
        "logo": {
          "@type": "ImageObject",
          "url": "https://paperxify.com/logo.png",
          "width": 512,
          "height": 512
        }
      },
      {
        "@type": "ItemList",
        "name": "Site Navigation",
        "itemListElement": [
          { "@type": "SiteNavigationElement", "position": 1, "name": "YouTube to Notes", "url": "https://paperxify.com/youtube-to-notes" },
          { "@type": "SiteNavigationElement", "position": 2, "name": "Study Notes Library", "url": "https://paperxify.com/notes" },
          { "@type": "SiteNavigationElement", "position": 3, "name": "AI Writer", "url": "https://paperxify.com/ai-writer" },
          { "@type": "SiteNavigationElement", "position": 4, "name": "Pricing", "url": "https://paperxify.com/pricing" }
        ]
      }
    ]
  };

  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400;1,600;1,700&family=Montserrat:wght@400;600;700;800&family=Fjalla+One&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SchemaMarkup schema={generateOrganizationSchema()} />
      </head>
      <body className="font-sans antialiased bg-black text-white selection:bg-red-900/50">
        {/* Google Analytics / Tag Manager (G-VK6RMJ2KVV & AW-363591459) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-VK6RMJ2KVV"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-VK6RMJ2KVV');
            gtag('config', 'AW-363591459');
          `}
        </Script>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}