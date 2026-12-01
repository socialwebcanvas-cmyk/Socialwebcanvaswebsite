import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pricing — SocialWebCanvas",
  description:
    "Simple, honest pricing for every kind of website—from student portfolios to full-scale builds and mobile apps. Order in one tap on WhatsApp.",
};

// WhatsApp business number (country code + number, digits only).
const WHATSAPP_NUMBER = "916351769681";

const plans = [
  {
    title: "Student Portfolio",
    discount: "75% OFF",
    oldPrice: "₹7,999",
    price: "₹1,999",
    description: "Ideal for students, freshers, and job seekers to showcase their skills.",
    features: [
      "1 Page Personal Portfolio",
      "About Me & Skills Section",
      "Education & Project Showcase",
      "Resume Download Button",
      "Responsive Mobile Design",
      "Social Media Links",
      "Contact Section",
      "48-Hour Delivery",
      "1 Revision Included",
    ],
  },
  {
    title: "Starter",
    discount: "20% OFF",
    oldPrice: "₹14,999",
    price: "₹11,999",
    description: "Perfect for small businesses and startups getting started online.",
    features: [
      "Up to 5 Website Pages",
      "Modern & Responsive Design",
      "Home, About, Services & Contact",
      "Contact Form Integration",
      "WhatsApp Integration",
      "Google Maps Integration",
      "Social Media Integration",
      "Basic SEO Setup",
      "Mobile & Tablet Optimization",
      "2 Revisions Included",
    ],
  },
  {
    title: "Professional",
    discount: "20% OFF",
    flag: "✨ MOST POPULAR",
    oldPrice: "₹29,999",
    price: "₹23,999",
    description: "Best for growing businesses looking for a professional online presence.",
    features: [
      "Up to 10 Website Pages",
      "Premium UI/UX Design",
      "Custom Animations & Interactions",
      "Blog / News Section",
      "Admin Panel / CMS (Basic)",
      "WhatsApp & Contact Integration",
      "Google Analytics Integration",
      "SEO Optimization",
      "Performance & Speed Optimization",
      "3 Revisions Included",
    ],
    featured: true,
  },
  {
    title: "Premium",
    discount: "20% OFF",
    oldPrice: "₹49,999",
    price: "₹39,999",
    description: "Complete digital solutions for established businesses and ambitious brands.",
    features: [
      "Up to 15 Website Pages",
      "Premium Custom UI/UX Design",
      "Dynamic Database Integration",
      "Custom Admin Dashboard",
      "User Login & Registration",
      "API Integration",
      "Advanced SEO Optimization",
      "Google Analytics & Tracking",
      "Booking / E-commerce Features (Basic)",
      "Advanced Speed Optimization",
      "4 Revisions Included",
    ],
  },
  {
    title: "Android App Development",
    discount: "25% OFF",
    flag: "🔥 TRENDING",
    oldPrice: "₹39,999",
    price: "₹29,999",
    description: "Launch your own Android application with a custom design and functionality.",
    features: [
      "Custom Android App UI/UX",
      "Up to 10 Screens",
      "Login & Registration",
      "Backend & Database Integration",
      "API Integration",
      "Push Notifications (Basic)",
      "Basic Admin Panel",
      "Testing & Bug Fixing",
      "Play Store Publishing Assistance",
      "1 Month Free Support",
    ],
    featured: true,
  },
];

const orderLink = (title: string, price: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi! I'd like to order the ${title} plan (${price}).`)}`;

function WhatsAppIcon() {
  return (
    <svg aria-hidden="true" fill="currentColor" height="16" viewBox="0 0 24 24" width="16" xmlns="http://www.w3.org/2000/svg">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

export default function Pricing() {
  return (
    <>
      <div className="pricing-page">
        <section className="pricing-hero section-wrap">
          <div className="hero-kicker"><span className="status-dot" /> SIMPLE, HONEST PRICING</div>
          <h1>Pick a plan.<br /><span>We&apos;ll do the rest.</span></h1>
          <p className="hero-description">Clear prices, no surprises, and a friendly team behind every plan. Order in one tap on WhatsApp.</p>
        </section>

        <section className="pricing-section section-wrap">
          <div className="pricing-grid">
            {plans.map((plan) => (
              <article className={plan.featured ? "price-card featured" : "price-card"} key={plan.title}>
                {plan.flag ? <span className="price-flag">{plan.flag}</span> : null}
                <span className="price-off">{plan.discount}</span>
                <h3 className="price-title">{plan.title}</h3>
                <p className="price-old">{plan.oldPrice}</p>
                <p className="price-now">{plan.price}</p>
                <p className="price-desc">{plan.description}</p>
                <ul className="price-features">
                  {plan.features.map((feature) => (
                    <li key={feature}><span aria-hidden="true" className="price-check">✓</span>{feature}</li>
                  ))}
                </ul>
                <a
                  className={plan.featured ? "price-order solid" : "price-order"}
                  href={orderLink(plan.title, plan.price)}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <WhatsAppIcon /> Order Now
                </a>
              </article>
            ))}
          </div>
          <div className="pricing-note">
            <p><span aria-hidden="true">✳</span> Need something different? <Link href="/contact">Let&apos;s build a custom plan ↗</Link></p>
          </div>
        </section>
      </div>

      <a
        aria-label="Chat with us on WhatsApp"
        className="whatsapp-float"
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        rel="noopener noreferrer"
        target="_blank"
      >
        <WhatsAppIcon />
      </a>
    </>
  );
}
