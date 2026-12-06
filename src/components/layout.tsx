import Link from "next/link";
import Image from "next/image";
import { Arrow } from "./arrow";
import type { ReactNode } from "react";
import { pages, site } from "@/config/site";
import { MobileNavigation } from "./site-interactions";

const navigation = [
  { href: "/about/", label: pages["/about/"].title },
  { href: "/journal/", label: pages["/journal/"].title },
  { href: "/contact/", label: pages["/contact/"].title },
];

function NavigationLinks() {
  return navigation.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>);
}

function CollectionLink({ className, announcement = false }: { className?: string; announcement?: boolean }) {
  const label = announcement
    ? (site.storeEnabled ? "Discover the first ViEli collection" : "The first ViEli collection is coming soon")
    : (site.storeEnabled ? "Shop the collection" : "The collection");
  const content = <>{label}<Arrow direction={site.storeEnabled ? "up" : "down"} /></>;

  return site.storeEnabled
    ? <a className={className} href={site.storeUrl}>{content}</a>
    : <Link className={className} href="/#collection">{content}</Link>;
}

export function Header() {
  return (
    <header className="site-header">
      <div className="site-announcement"><CollectionLink announcement /></div>
      <div className="shell header-inner">
        <nav className="desktop-nav" aria-label="Main"><NavigationLinks /></nav>
        <Link className="brand-name header-brand" href="/" aria-label="ViEli home">
          <Image src="/brand/vieli-monogram.svg" alt="" width={32} height={21} />
          <span>ViEli</span>
        </Link>
        <CollectionLink className="header-collection" />
        <MobileNavigation>
          <NavigationLinks />
          <CollectionLink />
        </MobileNavigation>
      </div>
    </header>
  );
}

export function Address() {
  const { street, city, region, zip, country } = site.businessAddress;
  return <address>{street}<br />{city}, {region} {zip}<br />{country}</address>;
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-grid">
          <Link href="/" className="brand-name footer-brand" aria-label="ViEli home">
            <Image src="/brand/vieli-logo.svg" alt="ViEli. Move. Balance. Become." width={106} height={108} />
          </Link>
          <nav aria-label="Footer">
            <NavigationLinks />
            <CollectionLink />
          </nav>
          <nav aria-label="Legal">
            <Link href="/privacy/">Privacy Policy</Link>
            <Link href="/terms/">Terms of Use</Link>
          </nav>
          <div className="footer-contact">
            <p>ViEli is a brand operated by {site.legalBusinessName}.</p>
            {site.contactEmail && <p><a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a></p>}
            <Address />
          </div>
        </div>
        <div className="footer-end">
          <small>© {new Date().getUTCFullYear()} {site.legalBusinessName}. All rights reserved.</small>
          {site.socialLinks.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
        </div>
      </div>
    </footer>
  );
}

export function EditorialPage({ title, children, label }: { title: string; children: ReactNode; label?: string }) {
  return (
    <article className="shell editorial">
      {label && <p className="eyebrow ruled-label">{label}</p>}
      <h1>{title}</h1>
      <div className="editorial-body">{children}</div>
    </article>
  );
}
