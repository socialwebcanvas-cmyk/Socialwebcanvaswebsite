import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { demos } from "../demos";

const WHATSAPP_NUMBER = "916351769681";

export function generateStaticParams() {
  return demos.map((demo) => ({ slug: demo.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const demo = demos.find((item) => item.slug === slug);
  return {
    description: demo ? `A demo website built for ${demo.title} by SocialWebCanvas.` : "Demo website",
    title: demo ? `${demo.title} demo — SocialWebCanvas` : "Demo — SocialWebCanvas",
  };
}

export default async function DemoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = demos.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const demo = demos[index];
  const photos = [0, 1, 2, 3].map((offset) => demos[(index + offset) % demos.length]);
  const orderLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi! I'd like a website like the ${demo.title} demo.`)}`;

  return (
    <>
      <nav aria-label="Demo pages" className="demo-nav">
        <div className="demo-nav-brand">
          {demo.brand} <span>DEMO BY SOCIALWEBCANVAS</span>
        </div>
        <div className="demo-nav-links">
          <Link href="#demo-home">Home</Link>
          <Link href="#demo-about">About</Link>
          <Link href="#demo-services">Services</Link>
          <Link href="#demo-gallery">Gallery</Link>
          <Link href="#demo-contact">Contact</Link>
        </div>
      </nav>

      <section className="demo-hero demo-anchor" id="demo-home">
        <div>
          <span className="demo-kicker"><span className="status-dot" /> {demo.title.toUpperCase()}</span>
          <h1>{demo.tagline}<br /><em>{demo.taglineAccent}</em></h1>
          <p>{demo.intro}</p>
          <div className="demo-actions">
            <a className="button button-lime" href={orderLink} rel="noopener noreferrer" target="_blank">
              Order this website <span aria-hidden="true">↗</span>
            </a>
            <Link className="button button-dark" href="/#work">Back to all ideas <span aria-hidden="true">↓</span></Link>
          </div>
        </div>
        <div className="demo-hero-photo">
          <Image alt={demo.alt} fill priority sizes="(max-width: 900px) 100vw, 540px" src={`/projects/${demo.image}.jpg`} />
        </div>
      </section>

      <div className="intro-band">
        <section className="about-story section-wrap demo-anchor" id="demo-about">
          <div className="section-label"><span>01</span> ABOUT {demo.brand.toUpperCase()}</div>
          <div className="about-story-grid">
            <h2>{demo.aboutTitle.replace(".", "")}<span>.</span></h2>
            <div className="about-story-card">
              <p className="story-lead">{demo.about[0]}</p>
              <p>{demo.about[1]}</p>
            </div>
          </div>
        </section>
      </div>

      <section className="dark-band demo-dark demo-anchor" id="demo-services">
        <div className="section-wrap">
          <div className="section-label"><span>02</span> WHAT YOU GET</div>
          <div className="section-heading-row">
            <h2>Everything {demo.brand.split(" ")[0]} needs,<br /><span>ready to go.</span></h2>
            <p>Built around how {demo.title.toLowerCase()} actually work — not a generic template.</p>
          </div>
          <div className="service-grid">
            {demo.services.map(([name, text]) => (
              <article className="service-card" key={name}>
                <div className="service-card-top"><span className="service-icon">✳</span></div>
                <h3>{name}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="demo-gallery section-wrap demo-anchor" id="demo-gallery">
        <div className="section-label"><span>03</span> A CLOSER LOOK</div>
        <div className="section-heading-row">
          <h2>See it <span>come together.</span></h2>
          <p>A glimpse of the pages, mood, and details your finished site can carry.</p>
        </div>
        <div className="demo-gallery-grid">
          {photos.map((photo) => (
            <div className="project-card" key={photo.slug}>
              <div className="project-image">
                <Image
                  alt={`${demo.title} demo preview`}
                  className="project-photo"
                  fill
                  sizes="(max-width: 900px) 50vw, 25vw"
                  src={`/projects/${photo.image}.jpg`}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="about-cta section-wrap demo-anchor" id="demo-contact">
        <div>
          <span className="eyebrow">LIKE WHAT YOU SEE?</span>
          <h2>We&apos;ll build {demo.title} <span>for you.</span></h2>
        </div>
        <div className="demo-actions">
          <a className="button button-lime" href={orderLink} rel="noopener noreferrer" target="_blank">
            Order on WhatsApp <span aria-hidden="true">↗</span>
          </a>
          <Link className="button button-dark" href="/contact">Ask a question <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </>
  );
}
