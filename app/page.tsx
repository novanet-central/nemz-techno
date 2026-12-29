import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AnalysisBand } from "@/app/components/AnalysisBand";
import { ContactForm } from "@/app/components/ContactForm";
import { JsonLd } from "@/app/components/JsonLd";
import { ScrollToHash } from "@/app/components/ScrollToHash";
import { SiteFooter } from "@/app/components/SiteFooter";
import { SiteHeader } from "@/app/components/SiteHeader";
import { SkylineBanner } from "@/app/components/SkylineBanner";
import { getPublishedBlogPostPreviews } from "@/app/lib/blog";
import {
  absoluteUrl,
  organizationId,
  organizationName,
  siteDescription,
} from "@/app/lib/site";

const LATEST_ANALYSES = 6;

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "hu_HU",
    url: "/",
    siteName: organizationName,
    title: organizationName,
    description: siteDescription,
  },
};

export default function Home() {
  const homeSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${absoluteUrl("/")}#webpage`,
    name: organizationName,
    description: siteDescription,
    url: absoluteUrl("/"),
    inLanguage: "hu-HU",
    isPartOf: { "@id": `${absoluteUrl("/")}#website` },
    about: { "@id": organizationId },
  };

  return (
    <>
      <SiteHeader activePage="home" />

      <main id="top">
        <JsonLd data={homeSchema} />
        <SkylineBanner />

        <section id="elemzesek" aria-label="Friss elemzések">
          <Suspense fallback={<p className="status-line">Elemzések betöltése…</p>}>
            <LatestAnalyses />
          </Suspense>
          <Link className="all-analyses" href="/elemzesek">Összes elemzés</Link>
        </section>

        <section className="contact" id="kapcsolat">
          <div className="contact-copy">
            <h2>Üzenjen nekünk</h2>
            <p>
              Kérdése, témajavaslata vagy forrása van? Írjon az űrlapon, vagy
              közvetlenül a{" "}
              <a href="mailto:szerkesztoseg@nemzetitechnokrata.hu">
                szerkesztoseg@nemzetitechnokrata.hu
              </a>{" "}
              címre.
            </p>
          </div>
          <ContactForm
            turnstileSiteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY}
          />
        </section>
      </main>

      <SiteFooter />
    </>
  );
}

async function LatestAnalyses() {
  const analyses = await getPublishedBlogPostPreviews(LATEST_ANALYSES);

  if (analyses.length === 0) {
    return <p className="status-line">Még nincs publikált elemzés.</p>;
  }

  return (
    <>
      <ol className="bands bands-lead">
        {analyses.map((analysis) => (
          <AnalysisBand analysis={analysis} key={analysis.id} />
        ))}
      </ol>
      <ScrollToHash />
    </>
  );
}
