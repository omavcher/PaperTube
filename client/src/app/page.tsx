import type { Metadata } from "next";
import HomeClient from "./HomeClient";
import { generateMetadataForPage, generateJsonLdForPage } from "@/lib/seo-helpers";

export const metadata: Metadata = generateMetadataForPage("home", "global");

export default function Page() {
  const jsonLd = generateJsonLdForPage("home", "global");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeClient />
    </>
  );
}

