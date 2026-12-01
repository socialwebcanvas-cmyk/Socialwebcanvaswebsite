import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "SocialWebCanvas — Websites that bring you more customers",
  description:
    "We design and build thoughtful, high-performing websites that help ambitious small businesses grow.",
};

function BrandMark() {
  return (
    <Link aria-label="SocialWebCanvas home" className="brand" href="/">
      <img alt="SocialWebCanvas" height={511} src="/socialwebcanvas-logo.png" width={706} />
    </Link>
  );
}

function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <BrandMark />
        <nav aria-label="Main navigation" className="main-nav">
          <Link href="/">Home</Link>
          <Link href="/#work">Services</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <Link className="button button-dark header-cta" href="/contact">
          Let&apos;s talk <span aria-hidden="true">↗</span>
        </Link>
        <details className="mobile-nav">
          <summary aria-label="Open navigation menu">
            <span />
            <span />
          </summary>
          <nav aria-label="Mobile navigation">
            <Link href="/">Home</Link>
            <Link href="/#work">Services</Link>
            <Link href="/pricing">Pricing</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/contact">Let&apos;s talk ↗</Link>
          </nav>
        </details>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <BrandMark />
          <p>Good people. Great websites. More room to grow.</p>
        </div>
        <div className="footer-links">
          <span className="eyebrow">EXPLORE</span>
          <Link href="/">Home</Link>
          <Link href="/#work">Services</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/about">About us</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div className="footer-address">
          <span className="eyebrow">FIND US</span>
          <span><i aria-hidden="true">✳</i> Gujarat, India</span>
          <a href="mailto:socialwebcanvas@gmail.com"><i aria-hidden="true">✳</i> socialwebcanvas@gmail.com</a>
          <a href="https://wa.me/916351769681" rel="noopener noreferrer" target="_blank"><i aria-hidden="true">✳</i> WhatsApp: +91 63517 69681</a>
        </div>
        <div className="footer-note">
          <span className="eyebrow">HAVE A GOOD ONE IN MIND?</span>
          <Link className="footer-cta" href="/contact">
            Let&apos;s make it happen <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} SocialWebCanvas</span>
        <span>Made for people building something good.</span>
      </div>
    </footer>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
