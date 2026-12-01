import Link from "next/link";

const projectTypes = ["A new website", "A redesign", "Branding", "Something else"];

export default function Contact() {
  return (
    <>
      <section className="contact-hero section-wrap">
        <div className="hero-kicker"><span className="status-dot" /> YOUR NEXT GOOD THING STARTS HERE</div>
        <h1>Tell us what<br />you&apos;re <span>building.</span></h1>
        <p className="hero-description">A fresh idea, a big question, or just a little curiosity—we&apos;re all ears. Tell us a bit about it.</p>
      </section>
      <section className="contact-section section-wrap">
        <div className="contact-card">
          <div className="contact-card-intro">
            <span className="eyebrow">A NOTE TO THE STUDIO</span>
            <h2>Let&apos;s make<br /><em>something good.</em></h2>
            <p>Share a little about your project and we&apos;ll be in touch to set up a friendly, no-pressure chat.</p>
            <div className="contact-promise"><span>✳</span><p><strong>Good conversations, no commitments.</strong><br />We&apos;ll help you find the right next step.</p></div>
          </div>
          <form action="mailto:socialwebcanvas@gmail.com" className="contact-form" encType="text/plain" method="post">
            <label htmlFor="name">Your name <span>*</span></label>
            <input autoComplete="name" id="name" name="Name" placeholder="What should we call you?" required />
            <label htmlFor="email">Email address <span>*</span></label>
            <input autoComplete="email" id="email" name="Email" placeholder="you@example.com" required type="email" />
            <label htmlFor="project">What are you looking for?</label>
            <select defaultValue="" id="project" name="Project">
              <option disabled value="">Choose one (or don&apos;t!)</option>
              {projectTypes.map((type) => <option key={type}>{type}</option>)}
            </select>
            <label htmlFor="message">A little about your project <span>*</span></label>
            <textarea id="message" name="Message" placeholder="Tell us what you're dreaming up..." required rows={4} />
            <button className="button button-lime form-submit" type="submit">Send your note <span aria-hidden="true">↗</span></button>
            <p className="form-note">Your email app will open with your note ready to send.</p>
          </form>
        </div>
      </section>
      <section className="contact-details section-wrap">
        <a href="mailto:socialwebcanvas@gmail.com">
          <span className="detail-label">EMAIL US</span>
          <span className="detail-value">socialwebcanvas@gmail.com</span>
        </a>
        <a href="https://wa.me/916351769681" rel="noopener noreferrer" target="_blank">
          <span className="detail-label">WHATSAPP</span>
          <span className="detail-value">+91 63517 69681</span>
        </a>
        <div>
          <span className="detail-label">FIND US</span>
          <span className="detail-value">Gujarat, India</span>
        </div>
      </section>
      <section className="contact-footnote section-wrap">
        <span>✳</span>
        <p>Not quite ready to start a project? That&apos;s okay.<br /><Link href="/about">Get to know us first ↗</Link></p>
      </section>
    </>
  );
}
