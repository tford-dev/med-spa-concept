"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/data/services";
import { cn } from "@/lib/utils";

interface ConsultationFormProps {
  variant?: "hero" | "modal" | "full";
  submitLabel?: string;
  title?: string;
  description?: string;
  defaultService?: string;
  onSuccess?: () => void;
  className?: string;
}

interface ConsultationFormState {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  contactMethod: string;
  appointmentTime: string;
  message: string;
  consent: boolean;
}

const initialState: ConsultationFormState = {
  fullName: "",
  phone: "",
  email: "",
  service: "",
  contactMethod: "Call",
  appointmentTime: "Weekday mornings",
  message: "",
  consent: false
};

const inputStyles =
  "w-full rounded-xl border border-taupe/70 bg-white px-4 py-3 text-sm text-charcoal placeholder:text-stone/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2";

export function ConsultationForm({
  variant = "full",
  submitLabel = "Book Consultation",
  title,
  description,
  defaultService,
  onSuccess,
  className
}: ConsultationFormProps) {
  const [formState, setFormState] = useState<ConsultationFormState>({
    ...initialState,
    service: defaultService || ""
  });
  const [submitted, setSubmitted] = useState(false);
  const [consentError, setConsentError] = useState(false);
  const formId = useId();
  const consentRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (defaultService) {
      setFormState((previous) => ({ ...previous, service: defaultService }));
    }
  }, [defaultService]);

  function updateField<K extends keyof ConsultationFormState>(key: K, value: ConsultationFormState[K]) {
    if (key === "consent" && Boolean(value)) {
      setConsentError(false);
    }
    setFormState((previous) => ({ ...previous, [key]: value }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!formState.consent) {
      setConsentError(true);
      consentRef.current?.focus();
      return;
    }

    const payload = {
      ...formState,
      submittedAt: new Date().toISOString()
    };

    console.log("Consultation request:", payload);
    setConsentError(false);
    setSubmitted(true);
    onSuccess?.();

    setFormState({
      ...initialState,
      service: defaultService || ""
    });
  }

  if (submitted) {
    return (
      <div role="status" aria-live="polite" className={cn("rounded-2xl border border-teal/30 bg-ivory p-6 text-sm", className)}>
        <p className="text-lg font-semibold text-charcoal">Request Received</p>
        <p className="mt-2 text-stone">Thank you — our team will reach out within 1 business day.</p>
        <button
          type="button"
          className="mt-4 text-sm font-semibold text-teal"
          onClick={() => setSubmitted(false)}
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  const compact = variant === "hero";
  const fullNameId = `${formId}-full-name`;
  const phoneId = `${formId}-phone`;
  const emailId = `${formId}-email`;
  const serviceId = `${formId}-service`;
  const contactMethodId = `${formId}-contact-method`;
  const appointmentTimeId = `${formId}-appointment-time`;
  const messageId = `${formId}-message`;
  const consentId = `${formId}-consent`;
  const consentErrorId = `${formId}-consent-error`;

  return (
    <form className={cn("space-y-4", className)} onSubmit={handleSubmit}>
      {title ? <h3 className="font-serif text-3xl text-charcoal">{title}</h3> : null}
      {description ? <p id={`${formId}-description`} className="text-sm text-charcoal/80">{description}</p> : null}

      <div className={cn("grid gap-3", compact ? "md:grid-cols-2" : "md:grid-cols-2")}>
        <label htmlFor={fullNameId} className="space-y-2 text-sm">
          <span className="font-medium text-charcoal">Full Name</span>
          <input
            id={fullNameId}
            required
            name="fullName"
            value={formState.fullName}
            onChange={(event) => updateField("fullName", event.target.value)}
            className={inputStyles}
            autoComplete="name"
          />
        </label>
        <label htmlFor={phoneId} className="space-y-2 text-sm">
          <span className="font-medium text-charcoal">Phone</span>
          <input
            id={phoneId}
            required
            name="phone"
            type="tel"
            value={formState.phone}
            onChange={(event) => updateField("phone", event.target.value)}
            className={inputStyles}
            autoComplete="tel"
            inputMode="tel"
          />
        </label>
        <label htmlFor={emailId} className="space-y-2 text-sm">
          <span className="font-medium text-charcoal">Email</span>
          <input
            id={emailId}
            required
            name="email"
            type="email"
            value={formState.email}
            onChange={(event) => updateField("email", event.target.value)}
            className={inputStyles}
            autoComplete="email"
          />
        </label>
        <label htmlFor={serviceId} className="space-y-2 text-sm">
          <span className="font-medium text-charcoal">Service of Interest</span>
          <select
            id={serviceId}
            required
            name="service"
            value={formState.service}
            onChange={(event) => updateField("service", event.target.value)}
            className={inputStyles}
          >
            <option value="">Select a service</option>
            {services.map((service) => (
              <option key={service.slug} value={service.name}>
                {service.name}
              </option>
            ))}
          </select>
        </label>
        <label htmlFor={contactMethodId} className="space-y-2 text-sm">
          <span className="font-medium text-charcoal">Preferred Contact Method</span>
          <select
            id={contactMethodId}
            required
            name="contactMethod"
            value={formState.contactMethod}
            onChange={(event) => updateField("contactMethod", event.target.value)}
            className={inputStyles}
          >
            <option value="Call">Call</option>
            <option value="Text">Text</option>
            <option value="Email">Email</option>
          </select>
        </label>
        <label htmlFor={appointmentTimeId} className="space-y-2 text-sm">
          <span className="font-medium text-charcoal">Preferred Appointment Time</span>
          <select
            id={appointmentTimeId}
            required
            name="appointmentTime"
            value={formState.appointmentTime}
            onChange={(event) => updateField("appointmentTime", event.target.value)}
            className={inputStyles}
          >
            <option value="Weekday mornings">Weekday mornings</option>
            <option value="Weekday afternoons">Weekday afternoons</option>
            <option value="Evenings">Evenings</option>
            <option value="Saturday">Saturday</option>
            <option value="First available">First available</option>
          </select>
        </label>
      </div>

      <label htmlFor={messageId} className="space-y-2 text-sm">
        <span className="font-medium text-charcoal">Message / Goals</span>
        <textarea
          id={messageId}
          required
          name="message"
          value={formState.message}
          onChange={(event) => updateField("message", event.target.value)}
          rows={4}
          className={inputStyles}
          placeholder="Tell us what you're hoping to address."
        />
      </label>

      <label className="flex items-start gap-3 text-sm text-stone">
        <input
          ref={consentRef}
          id={consentId}
          required
          type="checkbox"
          checked={formState.consent}
          onChange={(event) => updateField("consent", event.target.checked)}
          aria-invalid={consentError}
          aria-describedby={consentError ? consentErrorId : undefined}
          className="mt-1 h-4 w-4 rounded border-champagne text-teal focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2"
        />
        <span className="text-charcoal/80">I agree to be contacted by TF Aesthetics & Med Spa.</span>
      </label>
      {consentError ? (
        <p id={consentErrorId} role="alert" className="text-sm font-medium text-red-700">
          Please check the consent box so we can contact you.
        </p>
      ) : null}

      <Button type="submit" className="w-full md:w-auto">
        {submitLabel}
      </Button>
    </form>
  );
}
