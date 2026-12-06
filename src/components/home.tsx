import Link from "next/link";
import Image from "next/image";
import { Arrow } from "./arrow";
import { site } from "@/config/site";

const pillars = [
  { title: "Move", description: "Explore strength, mobility, and purposeful movement." },
  { title: "Balance", description: "Create room for recovery, mindfulness, and everyday wellbeing." },
  { title: "Become", description: "Embrace progress, personal growth, and the journey ahead." },
];

export function Pillars() {
  return <ul className="pillars">
    {pillars.map(({ title, description }) => (
      <li key={title}><h3>{title}</h3><p>{description}</p></li>
    ))}
  </ul>;
}

export function Hero() {
  return <section className="hero" aria-labelledby="hero-title">
    <div className="hero-copy">
      <p className="eyebrow ruled-label">Move with intention</p>
      <h1 id="hero-title">Find your balance. <em>Become your best.</em></h1>
      <p className="hero-description">Thoughtfully considered essentials for movement, balance, and everyday wellbeing.</p>
      <div className="actions">
        {site.storeEnabled
          ? <a className="button" href={site.storeUrl}>Shop the collection <Arrow /></a>
          : <a className="button" href="#collection">Explore the collection <Arrow direction="down" /></a>}
      </div>
    </div>
    <div className="hero-media">
      <div className="hero-photo">
        <Image src="/editorial/side-plank.webp" alt="An athlete holds a side plank on a thin ivory yoga mat in a sunlit studio" width={1536} height={1024} unoptimized preload />
      </div>
      <div className="hero-seal">
        <Image src="/brand/vieli-logo.svg" alt="ViEli. Move. Balance. Become." width={124} height={126} />
      </div>
    </div>
  </section>;
}

export function CollectionPreview() {
  return <section id="collection" className="shell section-inner collection" aria-labelledby="collection-title">
    <div className="collection-heading">
      <div>
        <p className="eyebrow ruled-label">{site.storeEnabled ? "The collection" : "The first collection · Coming soon"}</p>
        <h2 id="collection-title">Essentials for <em>your practice.</em></h2>
      </div>
      <p>Considered pieces for the way you move, from focused studio sessions to the rituals you make your own.</p>
    </div>
    <div className="collection-grid">
      <article className="collection-card">
        <div className="collection-photo">
          <Image src="/editorial/studio-essentials.webp" alt="Two ivory capsule-shaped dumbbells beside a thin ivory yoga mat with one semicircular end and one flat end" width={1080} height={810} unoptimized />
        </div>
        <div className="collection-caption">
          <div><h3>Studio essentials</h3><p>For strength, mobility, and time on the mat.</p></div>
          {site.storeEnabled && <a className="circle-link" href={site.storeUrl} aria-label="Shop studio essentials"><Arrow /></a>}
        </div>
      </article>
      <article className="collection-card">
        <div className="collection-photo collection-photo-stretch">
          <Image src="/editorial/seated-stretch.webp" alt="An athlete sits in a stretch on a thin ivory yoga mat" width={1080} height={810} unoptimized />
        </div>
        <div className="collection-caption">
          <div><h3>Everyday rituals</h3><p>For the moments you take to slow down and reset.</p></div>
          <a className="circle-link" href="#discover" aria-label="Explore the ViEli philosophy"><Arrow direction="down" /></a>
        </div>
      </article>
    </div>
  </section>;
}

export function Philosophy() {
  return <section id="discover" className="philosophy" aria-labelledby="philosophy-title">
    <div className="shell section-inner philosophy-inner">
      <div className="section-heading">
        <p className="eyebrow ruled-label">Our philosophy</p>
        <h2 id="philosophy-title">Movement is more than a <em>practice.</em></h2>
        <p>At ViEli, we believe movement creates space to reconnect with yourself. The balance of strength and stillness inspires everything we’re building.</p>
        <Link className="text-link" href="/about/">Read our story <Arrow /></Link>
      </div>
      <Pillars />
    </div>
  </section>;
}

export function LaunchAnnouncement() {
  const newsletterUrl = site.newsletterEnabled && site.newsletterUrl;
  return <section className="launch" aria-labelledby="launch-title">
    <div className="shell section-inner launch-inner">
      <div>
        <p className="eyebrow ruled-label">The ViEli newsletter</p>
        <h2 id="launch-title">Notes from <em>ViEli.</em></h2>
      </div>
      <div className="launch-copy">
        <p>A little space for movement, everyday rituals, and news from the studio.</p>
        {newsletterUrl ? <a className="button" href={newsletterUrl}>Stay in the loop <Arrow /></a> : <p className="eyebrow launch-status">Newsletter coming soon</p>}
      </div>
    </div>
  </section>;
}
