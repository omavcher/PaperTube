import type { Metadata } from "next";
import NotesDirectoryClient, { SAMPLE_NOTES } from "./NotesDirectoryClient";

export const metadata: Metadata = {
  title: "Free AI Lecture Notes & Curated Study Library",
  description:
    "Explore AI-generated YouTube lecture notes across Computer Science, MIT Quantum Physics, Stanford ML, Economics, and Biology with LaTeX equations and PaperChat AI tutor.",
  keywords: [
    "AI lecture notes library",
    "YouTube lecture study notes",
    "Stanford CS229 notes",
    "MIT 8.04 quantum physics notes",
    "Paperxify sample notes",
    "AI study library",
  ],
  alternates: {
    canonical: "https://paperxify.com/notes",
  },
  openGraph: {
    title: "Free AI Lecture Notes & Curated Study Library | Paperxify",
    description:
      "Browse structured lecture summaries, LaTeX math equations, timestamps, and AI tutor walkthroughs generated with Paperxify.",
    url: "https://paperxify.com/notes",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Paperxify Academic Study Library",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free AI Lecture Notes & Curated Study Library | Paperxify",
    description:
      "Structured lecture summaries, LaTeX math, flashcards, and interactive AI tutoring from top university & CrashCourse lectures.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function NotesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Paperxify Academic Study Library",
    description:
      "Curated AI-generated lecture notes with LaTeX formulas, timestamps, flashcards, and interactive AI tutor dialogue.",
    url: "https://paperxify.com/notes",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: SAMPLE_NOTES.map((note, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: `https://paperxify.com/notes/${note.slug}`,
        name: note.title,
        description: note.description,
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <NotesDirectoryClient initialQuery={q || ""} />
    </>
  );
}
