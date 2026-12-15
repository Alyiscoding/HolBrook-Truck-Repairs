"use client";

import { useRef, useState, type FormEvent } from "react";
import { vehicleTypes } from "./inquiry-details";

const fieldStyle = "min-h-11 w-full min-w-0 rounded border border-outline bg-surface px-3 py-2 text-body-md text-on-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";
const labelStyle = "grid min-w-0 gap-1.5 text-label-md";
const sendError = "We couldn’t send your request. Please try again or call the shop.";

export function InquiryForm({ serviceOptions }: { serviceOptions: string[] }) {
  const [pending, setPending] = useState(false);
  const [feedback, setFeedback] = useState<{ sent: boolean; message: string } | null>(null);
  const submissionId = useRef<string | null>(null);
  const submitting = useRef(false);

  async function submitInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;

    const form = event.currentTarget;
    const body = JSON.stringify(Object.fromEntries(new FormData(form)));
    submitting.current = true;
    setPending(true);
    setFeedback(null);

    try {
      submissionId.current ??= crypto.randomUUID();
      const response = await fetch("/api/service-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Idempotency-Key": submissionId.current },
        body,
      });
      const result = await response.json() as { ok?: boolean; message?: string };
      if (!response.ok || !result.ok) {
        setFeedback({ sent: false, message: result.message ?? sendError });
        return;
      }
      form.reset();
      submissionId.current = null;
      setFeedback({ sent: true, message: "Your service request was sent to the shop." });
    } catch {
      setFeedback({ sent: false, message: sendError });
    } finally {
      submitting.current = false;
      setPending(false);
    }
  }

  return (
    <form aria-labelledby="service-inquiry-heading" method="post" onSubmit={submitInquiry} onInput={() => { submissionId.current = null; setFeedback(null); }}>
      <fieldset disabled={pending} className="grid min-w-0 gap-4 md:grid-cols-2 lg:gap-5">
        <label className={labelStyle}>
          Full Name *
          <input autoComplete="name" name="name" required maxLength={100} placeholder="Enter your full name" className={fieldStyle} />
        </label>
        <label className={labelStyle}>
          Phone Number *
          <input type="tel" autoComplete="tel" name="phone" required maxLength={40} placeholder="(928) 555-0100" className={fieldStyle} />
        </label>
        <label className={labelStyle}>
          Email Address (optional)
          <input type="email" autoComplete="email" name="email" maxLength={254} placeholder="driver@company.com" className={fieldStyle} />
        </label>
        <label className={labelStyle}>
          Company Name (optional)
          <input autoComplete="organization" name="company" maxLength={100} placeholder="Carrier or fleet name" className={fieldStyle} />
        </label>
        <label className={labelStyle}>
          Truck or Trailer Type
          <select name="vehicle" className={fieldStyle} defaultValue="">
            <option value="">Select a vehicle type</option>
            {vehicleTypes.map((type) => <option key={type}>{type}</option>)}
          </select>
        </label>
        <label className={labelStyle}>
          Required Service *
          <select name="service" required className={fieldStyle} defaultValue="">
            <option value="" disabled>Select a core service</option>
            {serviceOptions.map((service) => <option key={service}>{service}</option>)}
          </select>
        </label>
        <label className={`${labelStyle} md:col-span-2`}>
          Current Location (optional)
          <input name="location" maxLength={160} placeholder="I-40 direction and exit or mile marker" className={fieldStyle} />
        </label>
        <label className={`${labelStyle} md:col-span-2`}>
          Description of the Issue *
          <textarea name="issue" required rows={4} maxLength={900} placeholder="Describe the issue or service needed" className={`resize-y ${fieldStyle}`} />
        </label>
        <div hidden>
          <label>
            Leave this field empty
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <div className="grid gap-3 md:col-span-2">
          <button type="submit" className="min-h-11 rounded bg-accent px-5 py-3 text-label-lg text-on-accent hover:bg-accent-hover disabled:cursor-wait disabled:opacity-60 md:justify-self-start">
            {pending ? "Sending…" : "Submit Service Request"}
          </button>
          {feedback && (
            <p role={feedback.sent ? "status" : "alert"} className="text-body-sm text-on-surface">
              {feedback.message}
              {!feedback.sent && <> <a href="tel:+19289850287" className="text-primary underline">+1 (928) 985-0287</a></>}
            </p>
          )}
        </div>
      </fieldset>
    </form>
  );
}
