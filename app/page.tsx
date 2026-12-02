import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    image: "restaurant",
    alt: "Warm, welcoming neighborhood restaurant and bakery",
    description: "An inviting bakery website with a menu, ordering, and location details.",
    title: "Restaurant & Bakery",
  },
  {
    image: "jewellery",
    alt: "Gold jewelry displayed against a soft neutral background",
    description: "A refined jewellery shop for signature pieces and new collections.",
    title: "Jewellery",
  },
  {
    image: "estate",
    alt: "Welcoming modern home surrounded by greenery",
    description: "Property listings, neighbourhood highlights, and agent profiles.",
    title: "Real Estate",
  },
  {
    image: "burger",
    alt: "Gourmet double cheeseburger ready to serve",
    description: "A bold burger-shop site with delicious menus, combos, and directions.",
    title: "Burger Store",
  },
  {
    image: "gym",
    alt: "Modern gym with a full row of dumbbells",
    description: "Class schedules, trainer profiles, and a clear membership sign-up.",
    title: "Gym & Fitness",
  },
  {
    image: "rooms",
    alt: "Bright, comfortable contemporary hotel room",
    description: "Elegant accommodation pages that make booking feel effortless.",
    title: "Hotels & Stays",
  },
  {
    image: "fashion",
    alt: "Fashion shopper exploring a stylish clothing collection",
    description: "A standout collection for new arrivals, styling, and easy shopping.",
    title: "Fashion & Apparel",
  },
  {
    image: "grocery",
    alt: "Colorful fresh produce at a neighborhood grocery",
    description: "Fresh product listings, simple shopping, and speedy home delivery.",
    title: "Grocery Store",
  },
  {
    image: "salon",
    alt: "Modern salon interior prepared for a client",
    description: "A beautiful salon showcase with services, prices, and online booking.",
    title: "Salon & Spa",
  },
  {
    image: "professional",
    alt: "Professional team collaborating at a business meeting",
    description: "A polished, trustworthy online home for professional services.",
    title: "Professional Services",
  },
  {
    image: "portfolio",
    alt: "Creative website displayed on a desktop computer",
    description: "A personal portfolio to help students and professionals stand out.",
    title: "Personal Portfolio",
  },
  {
    image: "custom",
    alt: "Colorful paintbrushes for a creative design project",
    description: "Something different? We’ll shape a website around your big idea.",
    title: "Custom Build",
  },
];

const services = [
  {
    number: "01",
    title: "Websites that work",
    description:
      "A clear, considered website that makes it easy for the right people to choose you.",
    icon: "↗",
  },
  {
    number: "02",
    title: "A brand that feels like you",
    description:
      "Thoughtful visuals and words that show people who you are, before you even meet.",
    icon: "✳",
  },
  {
    number: "03",
    title: "Room to grow",
    description:
      "Fast, mobile-friendly foundations that can grow right alongside your business.",
    icon: "⌁",
  },
];

const steps = [
  ["01", "Get to know you", "We start with a real conversation about your people, your goals, and what makes your business yours."],
  ["02", "Make a thoughtful plan", "You get a clear direction, timeline, and price before we get into the good stuff."],
  ["03", "Build it together", "We design, refine, and launch your new site—with your input at every important step."],
];

export default function Home() {
  return (
    <>
      <div className="home-hero-wallpaper">
        <section className="hero section-wrap">
          <span aria-hidden="true" className="hero-spark one">✳</span>
          <span aria-hidden="true" className="hero-spark two">✳</span>
          <div className="hero-kicker"><span className="status-dot" /> DIGITAL SOLUTIONS FOR MODERN BUSINESSES</div>
          <h1>No Website? You&apos;re<br className="desktop-break" /> Losing Clients <span>Daily.</span></h1>
          <p className="hero-description">
            Your business deserves more than word of mouth. We build beautiful,
            mobile-friendly websites that help the right customers find you.
          </p>
          <div className="hero-actions">
            <Link className="button button-lime" href="/contact">Let&apos;s build your website <span aria-hidden="true">↗</span></Link>
            <Link className="button button-dark" href="#work">Explore our ideas <span aria-hidden="true">↓</span></Link>
          </div>
          <div className="hero-highlights">
            <span><i aria-hidden="true">✳</i> Designed around your business</span>
            <span><i aria-hidden="true">✳</i> Ready for every screen</span>
            <span><i aria-hidden="true">✳</i> Support from real people</span>
          </div>
        </section>
      </div>

      <section aria-labelledby="work-heading" className="work-section" id="work">
        <div className="section-wrap">
          <div className="section-label"><span>OUR IDEAS</span> MADE FOR THE WAY YOU WORK</div>
          <div className="work-heading-row">
            <h2 id="work-heading">Digital solutions for <span>every kind of business.</span></h2>
            <p>From your first idea to your next big step, we make websites that feel like you.</p>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <Link
                aria-label={`Discuss a ${project.title.toLowerCase()} website`}
                className="project-card"
                href="/contact"
                key={project.title}
              >
                <div className="project-image">
                  <Image
                    alt={project.alt}
                    className="project-photo"
                    fill
                    priority={index < 3}
                    sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 33vw"
                    src={`/projects/${project.image}.jpg`}
                  />
                  <span aria-hidden="true" className="project-arrow">↗</span>
                </div>
                <div className="project-caption">
                  <p><span aria-hidden="true">•</span> {project.description}</p>
                  <h3>{project.title}</h3>
                </div>
              </Link>
            ))}
          </div>
          <div className="work-cta">
            <p>Your business deserves a website of its own.</p>
            <Link className="button button-lime" href="/contact">Let&apos;s build yours <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>

      <div className="intro-band">
        <section className="intro-section section-wrap">
          <div className="section-label"><span>01</span> A BETTER FIRST IMPRESSION</div>
          <div className="intro-content">
            <h2>You do the good work.<br />We make sure <span>people find you.</span></h2>
            <div className="intro-aside">
              <p>People are already searching for what you do. A beautiful, useful website helps them find you, trust you, and take that first step.</p>
              <div className="intro-actions">
                <Link className="button button-lime" href="/contact">Start your project <span aria-hidden="true">↗</span></Link>
                <Link className="button button-dark" href="/about">Why choose us <span aria-hidden="true">↗</span></Link>
              </div>
            </div>
          </div>
          <div className="stats-row">
            <div><strong>01</strong><span>One friendly team<br />from start to launch</span></div>
            <div><strong>100<span>%</span></strong><span>Made to fit your<br />business—not a template</span></div>
            <div><strong>∞</strong><span>Care that carries on<br />after launch day</span></div>
          </div>
        </section>
      </div>

      <section className="services-section">
        <div className="section-wrap">
          <div className="section-label"><span>02</span> GOOD WORK, MADE SIMPLE</div>
          <div className="section-heading-row">
            <h2>Everything you need<br />to <span>show up beautifully.</span></h2>
            <p>Big-agency thinking, small-team kindness. All the right pieces, without the headache.</p>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.number}>
                <div className="service-card-top"><span className="service-icon">{service.icon}</span></div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <Link aria-label={`Learn about ${service.title}`} href="/about" className="service-arrow">↗</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="intro-band">
        <section className="process-section section-wrap">
          <div className="section-label"><span>03</span> NO MYSTERY. NO MESS.</div>
          <div className="section-heading-row">
            <h2>Good things happen<br /><span>one step at a time.</span></h2>
            <p>We keep things clear and collaborative, so you always know what&apos;s happening and what comes next.</p>
          </div>
          <div className="steps-grid">
            {steps.map(([number, title, description]) => (
              <article className="step-card" key={number}>
                <span className="step-number">{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>
      </div>

      <section className="cta-section section-wrap">
        <div className="cta-card">
          <span className="cta-spark" aria-hidden="true">✳</span>
          <div className="section-label"><span>YOUR NEXT CHAPTER</span></div>
          <h2>Let&apos;s Build Your<br />Website <em>Today.</em> 🚀</h2>
          <p>Get a modern, fast, professional website designed to help your business grow online.</p>
          <div className="cta-highlights">
            <span>✓ Mobile-friendly</span>
            <span>✓ Fast-loading</span>
            <span>✓ Made for your business</span>
          </div>
          <Link className="button button-lime" href="/contact">Start your project <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </>
  );
}
