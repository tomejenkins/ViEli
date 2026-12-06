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
  return <section className="shell hero" aria-labelledby="hero-title">
    <div className="hero-copy">
      <h1 id="hero-title">Find your <em>balance.</em></h1>
      <p className="hero-description">Thoughtful essentials for movement and everyday wellbeing.</p>
      <div className="actions">
        {site.storeEnabled
          ? <a className="button" href={site.storeUrl}>Shop the collection <Arrow /></a>
          : <a className="button" href="#collection">Explore the collection <Arrow direction="down" /></a>}
      </div>
    </div>
    <div className="hero-photo">
      <Image src="/editorial/side-plank.webp" alt="An athlete holds a side plank on an ivory yoga mat with the circular ViEli seal" width={1536} height={1024} unoptimized preload />
    </div>
  </section>;
}

export function CollectionPreview() {
  return <section id="collection" className="shell section-inner collection" aria-labelledby="collection-title">
    <h2 id="collection-title">Studio <em>essentials.</em></h2>
    <div className="collection-grid">
      <div className="collection-photo">
        <Image src="/editorial/studio-essentials.webp" alt="Two ivory capsule dumbbells beside a thin ivory yoga mat with a taupe ViEli seal on its rounded end" width={1080} height={810} unoptimized />
      </div>
      <div className="collection-copy">
        <div>
          <h3>The yoga mat</h3>
          <p>A slim, non-slip mat with the ViEli seal at its rounded end.</p>
        </div>
        <div>
          <h3>The capsule dumbbells</h3>
          <p>Smooth, ivory hand weights for your strength practice.</p>
        </div>
        {site.storeEnabled && <a className="text-link" href={site.storeUrl}>Shop ViEli <Arrow /></a>}
      </div>
    </div>
  </section>;
}

export function LaunchAnnouncement() {
  const newsletterUrl = site.newsletterEnabled && site.newsletterUrl;
  if (!newsletterUrl) return null;

  return <section className="launch" aria-labelledby="launch-title">
    <div className="shell launch-inner">
      <h2 id="launch-title">Notes from <em>ViEli.</em></h2>
      <a className="button" href={newsletterUrl}>Join the newsletter <Arrow /></a>
    </div>
  </section>;
}
