"use client";
import { useState, type SubmitEvent } from "react";

type ContactFormProps = { endpoint: string };

export default function ContactForm({ endpoint }: ContactFormProps) {
  const [status, setStatus] = useState("");
  async function send(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!endpoint)
      return setStatus(
        "The form isn’t connected yet. Please email me instead.",
      );
    setStatus("Sending…");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("Message sent.");
    } catch {
      setStatus("That didn’t send. Please email me instead.");
    }
  }
  return (
    <form className="contact" onSubmit={send}>
      <label>
        Full name
        <input name="name" required />
      </label>
      <label>
        Email
        <input name="email" type="email" required />
      </label>
      <label>
        Message
        <textarea name="message" rows={5} required />
      </label>
      <button className="pixel-btn">Send message</button>
      <p aria-live="polite">{status}</p>
    </form>
  );
}