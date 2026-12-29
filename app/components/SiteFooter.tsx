import { cacheLife } from "next/cache";
import Image from "next/image";
import Link from "next/link";

type SocialLink = {
  href: string;
  label: string;
};

function getSocialLink(
  value: string | undefined,
  label: string,
): SocialLink | undefined {
  if (!value) {
    return undefined;
  }

  try {
    const url = new URL(value);

    if (url.protocol !== "http:" && url.protocol !== "https:") {
      throw new Error("Unsupported protocol");
    }

    return { href: url.toString(), label };
  } catch {
    console.error(`Invalid ${label} URL configuration.`);
    return undefined;
  }
}

/* Óránként frissül, így évváltáskor újratelepítés nélkül is átvált. */
async function CurrentYear() {
  "use cache";
  cacheLife("hours");

  return new Intl.DateTimeFormat("en", {
    timeZone: "Europe/Budapest",
    year: "numeric",
  }).format(new Date());
}

export function SiteFooter() {
  const socialLinks = [
    getSocialLink(process.env.NEXT_PUBLIC_YOUTUBE_URL, "YouTube"),
    getSocialLink(process.env.NEXT_PUBLIC_FACEBOOK_URL, "Facebook"),
    getSocialLink(process.env.NEXT_PUBLIC_TWITTER_URL, "X"),
  ].filter((link): link is SocialLink => link !== undefined);

  return (
    <footer className="site-footer">
      <div className="footer-top">
        <Link className="wordmark" href="/">
          <Image src="/nt-jel.svg" alt="" width={32} height={30} />
          Nemzeti Technokrata
        </Link>
        <div className="footer-links">
          {socialLinks.map((link) => (
            <a href={link.href} key={link.label} rel="noopener noreferrer" target="_blank">
              {link.label}
            </a>
          ))}
          <a href="mailto:szerkesztoseg@nemzetitechnokrata.hu">szerkesztoseg@nemzetitechnokrata.hu</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© <CurrentYear /> Nemzeti Technokrata, Budapest</span>
        <Link href="/#adatkezeles">Adatkezelés</Link>
        <Link href="/#jogi">Jogi nyilatkozat</Link>
      </div>
    </footer>
  );
}
