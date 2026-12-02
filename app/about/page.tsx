import Link from "next/link";

const values = [
  ["People before pixels", "The best websites start with listening. We take time to understand the people you want to reach and the business you want to build."],
  ["Clear is kind", "No jargon, mystery fees, or disappearing acts. Just honest advice, a shared plan, and a friendly team in your corner."],
  ["Thoughtful by nature", "Every detail has a purpose—from the first hello to the last little interaction on your new website."],
];

export default function About() {
  return (
    <>
      <div className="page-hero-band">
        <section className="inner-hero section-wrap">
          <div className="hero-kicker"><span className="status-dot" /> THE PEOPLE BEHIND THE PIXELS</div>
          <h1>Small studio.<br /><span>Big heart.</span></h1>
          <p className="hero-description">We&apos;re a close-knit creative studio helping good people build a better presence online—one thoughtful website at a time.</p>
          <div className="page-hero-highlights">
            <span><i aria-hidden="true">✳</i> Real people, real care</span>
            <span><i aria-hidden="true">✳</i> Design that feels like you</span>
            <span><i aria-hidden="true">✳</i> Gujarat, India — working everywhere</span>
          </div>
        </section>
      </div>

      <div className="intro-band">
        <section className="about-story section-wrap">
          <div className="section-label"><span>01</span> WHY WE DO WHAT WE DO</div>
          <div className="about-story-grid">
            <h2>Online should feel<br />a little more <span>human.</span></h2>
            <div className="about-story-card">
              <p className="story-lead">Your website shouldn&apos;t feel like another thing on your to-do list. It should feel like you—only easier to find.</p>
              <p>We saw too many brilliant small businesses held back by confusing, outdated, or missing websites altogether. So we made a friendlier way to get online: considered design, clear communication, and genuine care for the people behind every project.</p>
              <p>From the first sketch to the little details after launch, we&apos;re here to make the whole thing feel easy—and make sure it does your business justice.</p>
              <Link className="button button-lime" href="/pricing">See our plans <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
        </section>
      </div>

      <section className="values-section dark-band">
        <div className="section-wrap">
          <div className="section-label"><span>02</span> WHAT WE BELIEVE</div>
          <div className="section-heading-row">
            <h2>Kindness is our<br /><span>starting point.</span></h2>
            <p>Not a buzzword. Just how we like to work—with care, clarity, and people at the centre of it.</p>
          </div>
          <div className="values-list">
            {values.map(([title, description], index) => (
              <article className="value-row" key={title}>
                <span>0{index + 1}</span><h3>{title}</h3><p>{description}</p><span aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-cta section-wrap">
        <div><span className="eyebrow">A GOOD PLACE TO START</span><h2>We&apos;d love to hear<br />what you&apos;re <span>dreaming up.</span></h2></div>
        <Link className="button button-lime" href="/contact">Come say hello <span aria-hidden="true">↗</span></Link>
      </section>
    </>
  );
}
