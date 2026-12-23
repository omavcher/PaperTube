import type { Metadata } from "next";
import { MOCK_NOTES } from "@/config/mock-notes";
import NoteClient from "./NoteClient";

function extractCleanSummary(markdown: string): string {
  const plain = markdown
    .replace(/\[IMAGE_PLACEHOLDER:[^\]]*\]/gi, " ")
    .replace(/[#>*_`~]/g, " ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
  if (plain.length <= 155) return plain;
  return `${plain.slice(0, 152).trim()}...`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const mockNote = MOCK_NOTES[slug];

  if (!mockNote) {
    return {
      title: "Study Note Workspace",
      description:
        "Private AI-generated study note, summary, and interactive PaperChat workspace on Paperxify.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const description = extractCleanSummary(mockNote.content || mockNote.title);
  const canonicalUrl = `https://paperxify.com/notes/${slug}`;
  const ogImage = mockNote.thumbnail || "/og-image.jpg";

  return {
    title: `${mockNote.title} — AI Study Notes & Takeaways`,
    description,
    keywords: [
      mockNote.title,
      `${mockNote.title} notes`,
      "AI lecture notes",
      "YouTube to notes sample",
      "Paperxify study guide",
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${mockNote.title} | Paperxify Study Notes`,
      description,
      url: canonicalUrl,
      type: "article",
      images: [
        {
          url: ogImage,
          width: 1280,
          height: 720,
          alt: mockNote.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${mockNote.title} | Paperxify Study Notes`,
      description,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function NoteDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const mockNote = MOCK_NOTES[slug] || null;

  const jsonLd = mockNote
    ? {
        "@context": "https://schema.org",
        "@type": "LearningResource",
        name: mockNote.title,
        description: extractCleanSummary(mockNote.content || mockNote.title),
        url: `https://paperxify.com/notes/${slug}`,
        learningResourceType: "Study Guide",
        isAccessibleForFree: true,
        provider: {
          "@type": "Organization",
          name: "Paperxify",
          url: "https://paperxify.com",
        },
        ...(mockNote.videoUrl ? { sameAs: mockNote.videoUrl } : {}),
      }
    : null;

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <NoteClient slug={slug} initialMockNote={mockNote} />
    </>
  );
}
