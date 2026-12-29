import Image from "next/image";
import Link from "next/link";

type ActivePage = "home" | "analyses" | "about";

type SiteHeaderProps = {
  activePage?: ActivePage;
};

const navigationItems: Array<{ href: string; label: string; page?: ActivePage }> = [
  { href: "/elemzesek", label: "Elemzések", page: "analyses" },
  { href: "/rolunk", label: "Rólunk", page: "about" },
];

export function SiteHeader({ activePage }: SiteHeaderProps) {
  return (
    <header className="site-header">
      <Link className="wordmark" href="/" aria-label="Nemzeti Technokrata kezdőlap">
        <Image src="/nt-jel.svg" alt="" width={32} height={30} loading="eager" />
        <span className="wordmark-type">Nemzeti Technokrata</span>
      </Link>
      <nav className="main-nav" aria-label="Fő navigáció">
        {navigationItems.map((item) => (
          <Link
            aria-current={item.page === activePage ? "page" : undefined}
            className={item.page === activePage ? "active" : undefined}
            href={item.href}
            key={item.label}
          >
            {item.label}
          </Link>
        ))}
        <Link className="nav-contact" href="/#kapcsolat">Üzenet</Link>
      </nav>
    </header>
  );
}
