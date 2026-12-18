"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Demo } from "./demo/demos";
import { photoSrc } from "./demo/demos";

const WHATSAPP_NUMBER = "916351769681";

const STEPS = ["Home", "About", "Services", "Gallery", "Contact"] as const;

type Props = {
  demo: Demo;
  photos: { image: string; alt: string }[];
  onBack: () => void;
  onClose: () => void;
};

export default function DemoViewer({ demo, photos, onBack, onClose }: Props) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    setStep(0);
  }, [demo.slug]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") setStep((s) => Math.min(s + 1, STEPS.length - 1));
      if (event.key === "ArrowLeft") setStep((s) => Math.max(s - 1, 0));
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const orderLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi! I'd like a website like the ${demo.title} demo.`)}`;

  return (
    <div aria-label={demo.title} aria-modal="true" className="gallery-overlay" role="dialog" onClick={onClose}>
      <div className="demo-viewer" onClick={(event) => event.stopPropagation()}>
        <div className="demo-viewer-top">
          <span className="demo-viewer-brand">
            {demo.brand} <em>DEMO</em>
          </span>
          <nav aria-label="Demo pages" className="demo-viewer-tabs">
            {STEPS.map((label, i) => (
              <button className={i === step ? "tab active" : "tab"} key={label} onClick={() => setStep(i)} type="button">
                {label}
              </button>
            ))}
          </nav>
          <button aria-label="Close demo" className="gallery-close" onClick={onClose} type="button">✕</button>
        </div>

        <div className="demo-viewer-body" key={step}>
          {step === 0 ? (
            <div className="viewer-page viewer-home">
              <span className="viewer-kicker"><span className="status-dot" /> {demo.title.toUpperCase()}</span>
              <h2>{demo.tagline} <em>{demo.taglineAccent}</em></h2>
              <p>{demo.intro}</p>
              <div className="viewer-hero-photo">
                <Image alt={demo.alt} fill sizes="(max-width: 900px) 100vw, 760px" src={`/projects/${demo.image}.jpg`} />
              </div>
            </div>
          ) : null}

          {step === 1 ? (
            <div className="viewer-page">
              <h2>{demo.aboutTitle.replace(/\.$/, "")}<span>.</span></h2>
              <p className="viewer-lead">{demo.about[0]}</p>
              <p className="viewer-text">{demo.about[1]}</p>
            </div>
          ) : null}

          {step === 2 ? (
            <div className="viewer-page">
              <h2>What you get, <span>ready to go.</span></h2>
              <div className="viewer-services">
                {demo.services.map(([name, text]) => (
                  <article className="viewer-service" key={name}>
                    <span aria-hidden="true">✳</span>
                    <h3>{name}</h3>
                    <p>{text}</p>
                  </article>
                ))}
              </div>
            </div>
          ) : null}

          {step === 3 ? (
            <div className="viewer-page">
              <h2>See it <span>come together.</span></h2>
              <div className="viewer-photos">
                {photos.map((photo) => (
                  <div className="viewer-photo" key={photo.image}>
                    <Image alt={photo.alt} fill sizes="(max-width: 900px) 50vw, 380px" src={photoSrc(photo.image)} />
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {step === 4 ? (
            <div className="viewer-page viewer-contact">
              <h2>We&apos;ll build {demo.title} <span>for you.</span></h2>
              <p className="viewer-text">Like what you see? Order it in one tap on WhatsApp, or send us a question — we reply fast.</p>
              <div className="viewer-actions">
                <a className="button button-lime" href={orderLink} rel="noopener noreferrer" target="_blank">
                  Order on WhatsApp <span aria-hidden="true">↗</span>
                </a>
                <Link className="button button-dark" href="/contact">Ask a question <span aria-hidden="true">↗</span></Link>
              </div>
            </div>
          ) : null}
        </div>

        <div className="demo-viewer-foot">
          <button className="button button-dark viewer-nav" onClick={() => (step === 0 ? onBack() : setStep(step - 1))} type="button">
            {step === 0 ? "← Back to photos" : "← Previous"}
          </button>
          <span className="viewer-count">{step + 1} / {STEPS.length}</span>
          {step < STEPS.length - 1 ? (
            <button className="button button-lime viewer-nav" onClick={() => setStep(step + 1)} type="button">
              Next <span aria-hidden="true">→</span>
            </button>
          ) : (
            <a className="button button-lime viewer-nav" href={orderLink} rel="noopener noreferrer" target="_blank">
              Order this website <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
