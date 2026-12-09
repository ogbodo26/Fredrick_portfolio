import { useState } from "react";
import { ArrowUpRight, CodeXml, Phone, Send } from "lucide-react";

function ContactPage({ profile }) {
  const [formStatus, setFormStatus] = useState({ kind: "", message: "" });
  const [isSending, setIsSending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSending(true);
    setFormStatus({ kind: "", message: "" });

    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch("/api/v1/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();

      if (!response.ok) {
        const detail = Object.values(result).flat().join(" ");
        throw new Error(detail || "Your message could not be sent. Please try again.");
      }

      form.reset();
      setFormStatus({ kind: "success", message: "Thanks for reaching out. I’ll be in touch soon." });
    } catch (error) {
      setFormStatus({
        kind: "error",
        message: error.message || "Something went wrong. Please try again.",
      });
    } finally {
      setIsSending(false);
    }
  }

  return (
    <section className="contact-section page-wrap">
      <div className="contact-copy">
        <span className="eyebrow">01 / HAVE A PROJECT IN MIND?</span>
        <h2>Let’s make<br /><span>it work.</span></h2>
        <p>I’m always interested in meaningful projects, fresh ideas, and good conversations.</p>
        <a className="contact-email" href={`mailto:${profile.email}`}>
          {profile.email} <ArrowUpRight size={17} />
        </a>
        <div className="contact-socials">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <CodeXml size={17} /> GitHub
          </a>
          <a href={`tel:${profile.phones[0]}`} aria-label="Call Fredrick">
            <Phone size={17} /> Call me
          </a>
        </div>
      </div>
      <form className="contact-form" onSubmit={handleSubmit}>
        <label>
          <span>Your name</span>
          <input name="name" type="text" placeholder="How should I address you?" maxLength="100" required />
        </label>
        <label>
          <span>Email address</span>
          <input name="email" type="email" placeholder="you@example.com" required />
        </label>
        <label>
          <span>Your message</span>
          <textarea
            name="message"
            rows="4"
            maxLength="3000"
            placeholder="Tell me a little about what you have in mind..."
            required
          />
        </label>
        <button className="button button-light" type="submit" disabled={isSending}>
          {isSending ? "Sending..." : "Send message"} <Send size={15} />
        </button>
        <p className={`form-status ${formStatus.kind}`} aria-live="polite">
          {formStatus.message}
        </p>
      </form>
    </section>
  );
}

export default ContactPage;
