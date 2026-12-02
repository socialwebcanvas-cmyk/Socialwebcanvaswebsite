"use client";

import { useState } from "react";

const projectTypes = ["A new website", "A redesign", "Branding", "Something else"];

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        body: JSON.stringify({
          botcheck: data.get("botcheck") ? "filled" : "",
          email: data.get("email"),
          message: data.get("message"),
          name: data.get("name"),
          project: data.get("project"),
        }),
        headers: { "Content-Type": "application/json" },
        method: "POST",
      });
      const result = await response.json();
      if (response.ok && result.success) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <input className="hidden-honeypot" name="botcheck" tabIndex={-1} type="checkbox" />

      <label htmlFor="name">Your name <span>*</span></label>
      <input autoComplete="name" id="name" name="name" placeholder="What should we call you?" required />
      <label htmlFor="email">Email address <span>*</span></label>
      <input autoComplete="email" id="email" name="email" placeholder="you@example.com" required type="email" />
      <label htmlFor="project">What are you looking for?</label>
      <select defaultValue="" id="project" name="project">
        <option disabled value="">Choose one (or don&apos;t!)</option>
        {projectTypes.map((type) => <option key={type}>{type}</option>)}
      </select>
      <label htmlFor="message">A little about your project <span>*</span></label>
      <textarea id="message" name="message" placeholder="Tell us what you're dreaming up..." required rows={4} />
      <button className="button button-lime form-submit" disabled={status === "sending"} type="submit">
        {status === "sending" ? "Sending…" : "Send your note"} <span aria-hidden="true">↗</span>
      </button>
      {status === "success" ? (
        <p className="form-note form-success">✳ Thank you! Your note is on its way to socialwebcanvas@gmail.com — we&apos;ll reply soon.</p>
      ) : status === "error" ? (
        <p className="form-note form-error">Something went wrong — please email us directly at socialwebcanvas@gmail.com.</p>
      ) : (
        <p className="form-note">Sent straight to our inbox — no email app needed.</p>
      )}
    </form>
  );
}
