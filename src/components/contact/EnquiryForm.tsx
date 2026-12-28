"use client";
import { useRef, useState } from "react";
import { contact } from "@/content/site";
import { enquiryBody, enquiryTypes, validateEnquiry, type Enquiry, type EnquiryErrors } from "@/lib/enquiry";
import { pillClass, Roll } from "../ui";

type Status = "idle" | "sending" | "sent" | "failed";

const mailto = (e: Enquiry) =>
  `mailto:${contact.email}?subject=${encodeURIComponent(`${e.type} enquiry from ${e.name}`)}&body=${encodeURIComponent(enquiryBody(e))}`;

const field =
  "type-title w-full border-b border-line bg-transparent py-3 outline-none transition-colors placeholder:text-[#777] hover:border-mute focus:border-paper aria-invalid:border-red";

export function EnquiryForm() {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [last, setLast] = useState<Enquiry | null>(null);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const raw = Object.fromEntries(new FormData(e.currentTarget));
    const result = validateEnquiry(raw);
    setErrors(result.errors);
    const first = Object.keys(result.errors)[0];
    if (first) {
      setStatus("idle");
      const el = form.current?.elements.namedItem(first);
      (el instanceof RadioNodeList ? (el[0] as HTMLElement) : (el as HTMLElement | null))?.focus();
      return;
    }
    setLast(result.data);
    setStatus("sending");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(raw),
      });
      setStatus(res.ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="border-t border-line pt-8">
        <p className="type-heading">Enquiry sent.</p>
        <p className="type-body mt-3 text-mute">Thanks, {last?.name}. The reply will go to {last?.email}.</p>
        <button type="button" onClick={() => setStatus("idle")} className={`${pillClass} mt-8`}>
          <Roll>Send another</Roll>
        </button>
      </div>
    );
  }

  const describe = (name: keyof Enquiry) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });
  const error = (name: keyof Enquiry) =>
    errors[name] && (
      <p id={`${name}-error`} className="type-small mt-2 text-[#ff5a5a]">
        {errors[name]}
      </p>
    );

  return (
    <form ref={form} onSubmit={submit} noValidate className="grid gap-8">
      <fieldset aria-describedby={errors.type ? "type-error" : undefined}>
        <legend className="type-small mb-4">What is it about?</legend>
        <div className="flex flex-wrap gap-2">
          {enquiryTypes.map((t) => (
            <label
              key={t}
              className="type-body cursor-pointer rounded-full border-2 border-[#555] px-4 py-2 transition-colors hover:border-paper has-checked:border-paper has-checked:bg-paper has-checked:text-ink has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-red"
            >
              <input type="radio" name="type" value={t} className="sr-only" />
              {t}
            </label>
          ))}
        </div>
        {error("type")}
      </fieldset>
      <div className="grid gap-8 md:grid-cols-2 md:gap-5">
        <div>
          <label htmlFor="name" className="type-small">Name</label>
          <input id="name" name="name" autoComplete="name" className={field} {...describe("name")} />
          {error("name")}
        </div>
        <div>
          <label htmlFor="email" className="type-small">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" className={field} {...describe("email")} />
          {error("email")}
        </div>
      </div>
      <div>
        <label htmlFor="date" className="type-small">Date <span className="text-mute">(optional)</span></label>
        <input id="date" name="date" type="date" className={`${field} scheme-dark`} />
      </div>
      <div>
        <label htmlFor="message" className="type-small">Project details</label>
        <textarea id="message" name="message" rows={4} placeholder="Event or project, place, what you need" className={`${field} resize-y`} {...describe("message")} />
        {error("message")}
      </div>
      <div className="absolute -left-[9999px]" aria-hidden>
        <label>
          Company
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div>
        <button type="submit" disabled={status === "sending"} className={pillClass}>
          <Roll>{status === "sending" ? "Sending" : "Send enquiry"}</Roll>
        </button>
      </div>
      <div role="alert">
        {status === "failed" && last && (
          <p className="type-body text-mute">
            The form couldn’t send this. Your message is still here:{" "}
            <a href={mailto(last)} className="text-paper underline underline-offset-4">
              send it from your email app
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}
