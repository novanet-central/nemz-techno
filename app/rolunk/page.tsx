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
  title: "A műhelyről",
  description:
    "A Nemzeti Technokrata Műhely küldetése, elemzési szemlélete és geopolitikai-stratégiai fókuszterületei.",
  alternates: {
    canonical: "/rolunk",
  },
  openGraph: {
    type: "website",
    locale: "hu_HU",
    url: "/rolunk",
    siteName: organizationName,
    title: "A műhelyről",
    description:
      "A Nemzeti Technokrata Műhely küldetése, elemzési szemlélete és geopolitikai-stratégiai fókuszterületei.",
  },
  twitter: {
    card: "summary_large_image",
    title: "A műhelyről",
    description:
      "A Nemzeti Technokrata Műhely küldetése, elemzési szemlélete és geopolitikai-stratégiai fókuszterületei.",
    images: ["/opengraph-image"],
  },
};

export default function AboutPage() {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${absoluteUrl("/rolunk")}#about`,
    name: "A Nemzeti Technokrata Műhelyről",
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
            A Nemzeti Technokrata Műhely független szerkesztőségi kezdeményezés.
            A magyar stratégiai mozgásteret tárgyilagosan, pártpolitikai
            kötöttségek nélkül vizsgáljuk.
          </p>
        </section>

        <section className="about-block">
          <h2>Nem hangulatot keltünk. Értelmezünk.</h2>
          <div className="about-copy">
            <p>
              A nemzetközi folyamatok értelmezéséhez nem elegendő a napi
              hírek követése. Az események mögött működő gazdasági,
              intézményi és biztonságpolitikai összefüggéseket is látni kell.
            </p>
            <p>
              Munkánk célja, hogy ezekből a folyamatokból világos, magyar
              szempontból is értelmezhető következtetések szülessenek.
            </p>
          </div>
        </section>

        <section className="about-tenets" aria-label="Alapelvek">
          <p>A magyar érdek nem hangulatkérdés.</p>
          <p>A szuverenitás nem jelszó. Működőképesség.</p>
        </section>

        <section className="about-block about-method" id="modszer">
          <div>
            <h2>Így dolgozunk</h2>
            <p className="about-copy">
              A tények, a források és a következtetések nem ugyanazt jelentik.
              Munkánkban ezeket minden esetben elkülönítjük.
            </p>
          </div>
          <ol className="method-steps">
            {methodSteps.map((step, index) => (
              <li key={step.title}>
                <span aria-hidden="true">{index + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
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
