import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/app/components/JsonLd";
import { SiteFooter } from "@/app/components/SiteFooter";
import { SiteHeader } from "@/app/components/SiteHeader";
import { absoluteUrl, organizationId, organizationName } from "@/app/lib/site";

const topics = [
  { label: "Geopolitika", filter: "Geopolitika" },
  { label: "Európai Unió", filter: "Európai Unió" },
  { label: "Energiabiztonság", filter: "Energiabiztonság" },
  { label: "Gazdasági szuverenitás", filter: "Gazdasági szuverenitás" },
  { label: "Közép-Európa", filter: "Közép-Európa" },
  { label: "Védelem és stratégia", filter: "Védelmi stratégia" },
];

const methodSteps = [
  {
    title: "Feltárunk",
    text: "Elsődleges és többoldalú forrásokat vetünk össze.",
  },
  {
    title: "Összevetünk",
    text: "Az eseményt a tágabb politikai, gazdasági és intézményi térben értelmezzük.",
  },
  {
    title: "Következtetünk",
    text: "Megnevezzük a magyar stratégiai relevanciát és az ismert bizonytalanságokat.",
  },
];

export const metadata: Metadata = {
  title: "Nemzeti Technokrata",
  description:
    "A Nemzeti Technokrata küldetése, elemzési szemlélete és geopolitikai-stratégiai fókuszterületei.",
  alternates: {
    canonical: "/rolunk",
  },
  openGraph: {
    type: "website",
    locale: "hu_HU",
    url: "/rolunk",
    siteName: organizationName,
    title: "Nemzeti Technokrata",
    description:
      "A Nemzeti Technokrata küldetése, elemzési szemlélete és geopolitikai-stratégiai fókuszterületei.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nemzeti Technokrata",
    description:
      "A Nemzeti Technokrata küldetése, elemzési szemlélete és geopolitikai-stratégiai fókuszterületei.",
    images: ["/opengraph-image"],
  },
};

export default function AboutPage() {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${absoluteUrl("/rolunk")}#about`,
    name: "A Nemzeti Technokratáról",
    description: metadata.description,
    url: absoluteUrl("/rolunk"),
    inLanguage: "hu-HU",
    mainEntity: { "@id": organizationId },
  };

  return (
    <>
      <SiteHeader activePage="about" />

      <main>
        <JsonLd data={aboutSchema} />
        <section className="about-intro">
          <h1>Stratégiai gondolkodás. Magyar nézőpontból.</h1>
          <p>
            A Nemzeti Technokrata egy független kezdeményezés.
            A magyar stratégiai mozgásteret tárgyilagosan, pártpolitikai
            kötöttségek nélkül vizsgáljuk.
          </p>
        </section>

        <section className="about-block" id="temak">
          <h2>Azok a kérdések, amelyek alakítják a mozgásteret</h2>
          <ul className="about-topics-list">
            {topics.map((topic) => (
              <li key={topic.label}>
                <Link href={`/elemzesek?tema=${encodeURIComponent(topic.filter)}`}>
                  {topic.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
