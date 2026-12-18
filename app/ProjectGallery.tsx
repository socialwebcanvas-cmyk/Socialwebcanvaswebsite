"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import DemoViewer from "./DemoViewer";
import GalleryImage from "./GalleryImage";
import { demos, photoAlts, relatedPhotos } from "./demo/demos";

const WHATSAPP_NUMBER = "916351769681";

type Project = {
  image: string;
  alt: string;
  description: string;
  title: string;
};

const catalog: Project[] = [
  { image: "restaurant", alt: "Warm, welcoming neighborhood restaurant and bakery", description: "An inviting bakery website with a menu, ordering, and location details.", title: "Restaurant & Bakery" },
  { image: "jewellery", alt: "Gold jewelry displayed against a soft neutral background", description: "A refined jewellery shop for signature pieces and new collections.", title: "Jewellery" },
  { image: "estate", alt: "Welcoming modern home surrounded by greenery", description: "Property listings, neighbourhood highlights, and agent profiles.", title: "Real Estate" },
  { image: "burger", alt: "Gourmet double cheeseburger ready to serve", description: "A bold burger-shop site with delicious menus, combos, and directions.", title: "Burger Store" },
  { image: "gym", alt: "Modern gym with a full row of dumbbells", description: "Class schedules, trainer profiles, and a clear membership sign-up.", title: "Gym & Fitness" },
  { image: "rooms", alt: "Bright, comfortable contemporary hotel room", description: "Elegant accommodation pages that make booking feel effortless.", title: "Hotels & Stays" },
  { image: "fashion", alt: "Fashion shopper exploring a stylish clothing collection", description: "A standout collection for new arrivals, styling, and easy shopping.", title: "Fashion & Apparel" },
  { image: "grocery", alt: "Colorful fresh produce at a neighborhood grocery", description: "Fresh product listings, simple shopping, and speedy home delivery.", title: "Grocery Store" },
  { image: "salon", alt: "Modern salon interior prepared for a client", description: "A beautiful salon showcase with services, prices, and online booking.", title: "Salon & Spa" },
  { image: "professional", alt: "Professional team collaborating at a business meeting", description: "A polished, trustworthy online home for professional services.", title: "Professional Services" },
  { image: "portfolio", alt: "Creative website displayed on a desktop computer", description: "A personal portfolio to help students and professionals stand out.", title: "Personal Portfolio" },
  { image: "custom", alt: "Colorful paintbrushes for a creative design project", description: "Something different? We’ll shape a website around your big idea.", title: "Custom Build" },
];

// Demo gallery: each service shows only photos related to its kind of business
// (see relatedPhotos in demo/demos.ts).
const byImage: Record<string, Project> = Object.fromEntries(
  catalog.map((item) => [item.image, item]),
);

const galleryFor = (image: string): Project[] =>
  (relatedPhotos[image] ?? [image]).map((key) =>
    byImage[key] ?? {
      alt: photoAlts[key] ?? `${key.replace(/-/g, " ")} demo photo`,
      description: "",
      image: key,
      title: key,
    },
  );

const orderLink = (title: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi! I'd like a website like the ${title} demo.`)}`;

function Carousel({ project }: { project: Project }) {
  const slides = useMemo(() => galleryFor(project.image), [project.image]);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    setIndex(0);
  }, [project.image]);

  useEffect(() => {
    if (paused || slides.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), 3200);
    return () => window.clearInterval(id);
  }, [paused, slides.length]);

  return (
    <div
      className="gallery-viewport"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="gallery-track" style={{ transform: `translateX(-${index * 100}%)` }}>
        {slides.map((slide) => (
          <div className="gallery-slide" key={slide.image}>
            <GalleryImage
              alt={slide.alt}
              className="project-photo"
              image={slide.image}
              sizes="(max-width: 900px) 100vw, 680px"
            />
          </div>
        ))}
      </div>
      <button
        aria-label="Previous photo"
        className="gallery-nav prev"
        onClick={() => setIndex((i) => (i - 1 + slides.length) % slides.length)}
        type="button"
      >
        ←
      </button>
      <button
        aria-label="Next photo"
        className="gallery-nav next"
        onClick={() => setIndex((i) => (i + 1) % slides.length)}
        type="button"
      >
        →
      </button>
      <div className="gallery-dots">
        {slides.map((slide, i) => (
          <button
            aria-label={`Show photo ${i + 1}`}
            className={i === index ? "dot active" : "dot"}
            key={slide.image}
            onClick={() => setIndex(i)}
            type="button"
          />
        ))}
      </div>
    </div>
  );
}

export default function ProjectGallery() {
  const [active, setActive] = useState<number | null>(null);
  const [mode, setMode] = useState<"photos" | "demo">("photos");
  const [expanded, setExpanded] = useState(false);

  const close = useCallback(() => {
    setActive(null);
    setMode("photos");
  }, []);

  useEffect(() => {
    if (active === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active, close]);

  const project = active === null ? null : catalog[active];
  const demo = active === null ? null : demos.find((item) => item.slug === project?.image);
  const demoPhotos = useMemo(
    () => (project ? galleryFor(project.image).map((p) => ({ alt: p.alt, image: p.image })) : []),
    [project],
  );

  const visible = expanded ? catalog : catalog.slice(0, 6);

  return (
    <>
      <div className="project-grid">
        {visible.map((item, index) => (
          <button
            aria-label={`View ${item.title} demo photos`}
            className="project-card"
            key={item.title}
            onClick={() => {
              setMode("demo");
              setActive(index);
            }}
            type="button"
          >
            <div className="project-image">
              <Image
                alt={item.alt}
                className="project-photo"
                fill
                priority={index < 3}
                sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 33vw"
                src={`/projects/${item.image}.jpg`}
              />
              <span aria-hidden="true" className="project-arrow">↗</span>
            </div>
            <div className="project-caption">
              <p><span aria-hidden="true">•</span> {item.description}</p>
              <h3>{item.title}</h3>
            </div>
          </button>
        ))}
      </div>

      <div className="view-more-row">
        {expanded ? (
          <button className="button button-dark view-less" onClick={() => setExpanded(false)} type="button">
            Show less <span aria-hidden="true">↑</span>
          </button>
        ) : (
          <button className="button button-lime" onClick={() => setExpanded(true)} type="button">
            View more businesses <span aria-hidden="true">↓</span>
          </button>
        )}
      </div>

      {project && mode === "demo" && demo ? (
        <DemoViewer demo={demo} onBack={() => setMode("photos")} onClose={close} photos={demoPhotos} />
      ) : project ? (
        <div aria-label={project.title} aria-modal="true" className="gallery-overlay" role="dialog" onClick={close}>
          <div className="gallery-modal" onClick={(event) => event.stopPropagation()}>
            <button aria-label="Close gallery" className="gallery-close" onClick={close} type="button">✕</button>
            <Carousel project={project} />
            <div className="gallery-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="gallery-actions">
                <a className="button button-lime" href={orderLink(project.title)} rel="noopener noreferrer" target="_blank">
                  Order this website <span aria-hidden="true">↗</span>
                </a>
                <button className="button button-dark" onClick={() => setMode("demo")} type="button">
                  View full demo <span aria-hidden="true">↗</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
