import React, { useState } from "react";
import { DownloadIcon, Magnetic, Out } from "./UI";
import { profile } from "../content";
import resume from "../assets/Resume.pdf";

const EMAILJS = {
  service: "service_jpcmyr8",
  template: "template_gkelals",
  publicKey: "Y7GaFJP8CSRwkPWcI",
};

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle");
  const [copied, setCopied] = useState("");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied("Email address copied.");
    } catch {
      setCopied("Couldn’t copy automatically. Select the address to copy it.");
    }
    setTimeout(() => setCopied(""), 4000);
  }

  const update = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (status !== "sending") setStatus("idle");
  };

  async function submit(e) {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.send(
        EMAILJS.service,
        EMAILJS.template,
        {
          from_name: form.name.trim(),
          from_email: form.email.trim(),
          to_name: profile.name,
          to_email: profile.email,
          message: form.message.trim(),
        },
        EMAILJS.publicKey,
      );
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch {
      // The message stays in the form, and the fallback opens it in a mail app.
      setStatus("failed");
    }
  }

  const fallback = `mailto:${profile.email}?subject=${encodeURIComponent(
    `Portfolio message from ${form.name.trim() || "a visitor"}`,
  )}&body=${encodeURIComponent(
    `${form.message.trim()}\n\nFrom: ${form.name.trim()}\nEmail: ${form.email.trim()}`,
  )}`;

  return (
    <section className="section contact wrap" id="contact" aria-labelledby="contact-title">
      <div className="contact-main">
        <h2 id="contact-title" tabIndex={-1}>Get in touch</h2>
        <p className="section-lede">
          Email is the quickest way to reach me, whether it’s about an
          internship, a project or a question about my work.
        </p>
        <a className="contact-email" href={`mailto:${profile.email}`}>
          {/* Allow the address to wrap after the @ rather than mid-word. */}
          {profile.email.split("@")[0]}@<wbr />
          {profile.email.split("@")[1]}
        </a>
        <div className="contact-row">
          <button type="button" className="chip" onClick={copyEmail}>
            Copy address
          </button>
          <span className="copy-status" role="status">{copied}</span>
        </div>
        <ul className="contact-links">
          <li><Out className="u-link" href={profile.linkedin}>LinkedIn</Out></li>
          <li><Out className="u-link" href={profile.github}>GitHub</Out></li>
          <li>
            <a className="u-link" href={resume} download="Shiva-Yadav-Resume.pdf">
              Résumé, PDF <DownloadIcon />
            </a>
          </li>
        </ul>
      </div>

      <form className="contact-form" onSubmit={submit} aria-labelledby="form-title">
        <h3 id="form-title">Or send a message</h3>
        <div className="field">
          <label htmlFor="cf-name">Name</label>
          <input id="cf-name" name="name" autoComplete="name" value={form.name} onChange={update} maxLength={100} required pattern=".*\S.*" disabled={status === "sending"} />
        </div>
        <div className="field">
          <label htmlFor="cf-email">Email</label>
          <input id="cf-email" name="email" type="email" autoComplete="email" value={form.email} onChange={update} maxLength={254} required disabled={status === "sending"} />
        </div>
        <div className="field">
          <label htmlFor="cf-message">Message</label>
          <textarea id="cf-message" name="message" rows={5} value={form.message} onChange={update} minLength={10} maxLength={5000} required disabled={status === "sending"} />
        </div>
        <div className="form-foot">
          <Magnetic as="button" type="submit" className="btn btn-primary" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Send message"}
          </Magnetic>
          <div className={`form-status is-${status}`} role="status">
            {status === "sent" && "Message sent. Thank you."}
            {status === "failed" && (
              <>
                The form couldn’t send this message. Your text is still here.{" "}
                <a className="u-link" href={fallback}>Send it from your email app</a>.
              </>
            )}
          </div>
        </div>
      </form>
    </section>
  );
}
