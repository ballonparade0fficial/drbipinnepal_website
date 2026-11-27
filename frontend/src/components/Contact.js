import React, { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiMail, FiMapPin } from "react-icons/fi";
import { FaLinkedinIn } from "react-icons/fa";
import { getContactEmail } from "../config/contact";

function Contact({ data }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const contactEmail = getContactEmail(data.email);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!contactEmail) return;

    const subject = `Website message from ${form.name.trim() || "a visitor"}`;
    const body = [
      `Name: ${form.name.trim() || "Not provided"}`,
      `Email: ${form.email.trim() || "Not provided"}`,
      "",
      "Message:",
      form.message.trim(),
    ].join("\n");

    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const cards = [
    {
      icon: FiMail,
      title: "Email",
      value: contactEmail,
      href: contactEmail ? `mailto:${contactEmail}` : null,
      external: false,
    },
    {
      icon: FaLinkedinIn,
      title: "LinkedIn",
      value: "Connect on LinkedIn",
      href: data.linkedin,
      external: true,
    },
    {
      icon: FiMapPin,
      title: "Location",
      value: data.location,
      href: data.location
        ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(data.location)}`
        : null,
      external: true,
    },
    // A card with no link would be a dead box — drop it instead.
  ].filter((card) => card.href);

  return (
    <section id="contact" className="section" ref={ref}>
      <div className="container">
        <span className="eyebrow section-eyebrow">Get in Touch</span>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
        >
          {data.title}
        </motion.h2>
        <div className="contact-grid">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.a
                key={card.title}
                className="contact-card"
                href={card.href}
                {...(card.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.08 * index }}
              >
                <span className="contact-icon">
                  <Icon />
                </span>
                <span className="contact-title">{card.title}</span>
                <span className="contact-value">{card.value}</span>
              </motion.a>
            );
          })}
        </div>
        {contactEmail && (
          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.24 }}
          >
            <div className="contact-form-heading">
              <span className="contact-form-kicker">Send a message</span>
              <h3>Start a conversation</h3>
              <p>
                Your default email app will open with your message ready to send to{" "}
                <strong>{contactEmail}</strong>.
              </p>
            </div>
            <div className="contact-form-fields">
              <label>
                Your name
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={(event) => setForm({ ...form, name: event.target.value })}
                  autoComplete="name"
                  placeholder="Your name"
                />
              </label>
              <label>
                Your email
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={(event) => setForm({ ...form, email: event.target.value })}
                  autoComplete="email"
                  placeholder="you@example.com"
                />
              </label>
              <label className="contact-form-message">
                Your message
                <textarea
                  name="message"
                  value={form.message}
                  onChange={(event) => setForm({ ...form, message: event.target.value })}
                  placeholder="How can Dr. Bipin Nepal help?"
                  rows="5"
                  required
                />
              </label>
            </div>
            <button type="submit" className="btn btn-primary contact-submit">
              Prepare email message
            </button>
          </motion.form>
        )}
        {data.note && <p className="contact-note">{data.note}</p>}
      </div>
    </section>
  );
}

export default Contact;
