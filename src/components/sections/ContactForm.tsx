import { useState } from "react";
import type { ChangeEvent, FormEvent, ReactNode } from "react";
import { Send } from "lucide-react";
import { siteConfig } from "../../data/site";
import { Button } from "../ui/Button";

interface FormValues {
  name: string;
  email: string;
  message: string;
}

type FieldName = keyof FormValues;
type FormErrors = Partial<Record<FieldName, string>>;

const emptyValues: FormValues = { name: "", email: "", message: "" };
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const fieldOrder: FieldName[] = ["name", "email", "message"];

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) errors.name = "Enter your name.";
  if (!emailPattern.test(values.email.trim())) {
    errors.email = "Enter a valid email address, like name@example.com.";
  }
  if (values.message.trim().length < 10) {
    errors.message = "Write a message of at least 10 characters.";
  }
  return errors;
}

function inputStyles(hasError: boolean): string {
  return `w-full rounded-xl border bg-ink/60 px-4 py-3 text-[0.95rem] text-fg placeholder:text-muted/60 transition-colors duration-200 focus:outline-none focus-visible:border-emerald-400/70 focus-visible:ring-2 focus-visible:ring-emerald-400/30 ${
    hasError ? "border-red-400/60" : "border-line"
  }`;
}

interface FormFieldProps {
  field: FieldName;
  label: string;
  error?: string;
  children: ReactNode;
}

function FormField({ field, label, error, children }: FormFieldProps) {
  return (
    <div>
      <label htmlFor={`contact-${field}`} className="mb-2 block text-sm font-medium">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`contact-${field}-error`} className="mt-2 text-sm text-red-300">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(emptyValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleChange =
    (field: FieldName) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { value } = event.target;
      setValues((previous) => ({ ...previous, [field]: value }));
      setSubmitted(false);
      if (errors[field]) {
        setErrors((previous) => {
          const next = { ...previous };
          delete next[field];
          return next;
        });
      }
    };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    const firstInvalid = fieldOrder.find((field) => nextErrors[field]);
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }

    // No backend is connected, so the message is handed to the visitor's email app.
    const subject = encodeURIComponent(`Portfolio message from ${values.name.trim()}`);
    const body = encodeURIComponent(
      `${values.message.trim()}\n\n${values.name.trim()}\n${values.email.trim()}`,
    );
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;

    setValues(emptyValues);
    setSubmitted(true);
  };

  const describedBy = (field: FieldName): string | undefined =>
    errors[field] ? `contact-${field}-error` : undefined;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-2xl border border-line bg-surface/80 p-6 backdrop-blur sm:p-8"
    >
      <FormField field="name" label="Name" error={errors.name}>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          value={values.name}
          onChange={handleChange("name")}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={describedBy("name")}
          placeholder="Your name"
          className={inputStyles(Boolean(errors.name))}
        />
      </FormField>

      <FormField field="email" label="Email" error={errors.email}>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={handleChange("email")}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={describedBy("email")}
          placeholder="you@example.com"
          className={inputStyles(Boolean(errors.email))}
        />
      </FormField>

      <FormField field="message" label="Message" error={errors.message}>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={values.message}
          onChange={handleChange("message")}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={describedBy("message")}
          placeholder="Tell me about your project or opportunity"
          className={`${inputStyles(Boolean(errors.message))} resize-y`}
        />
      </FormField>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <Button
          type="submit"
          icon={<Send className="size-4" aria-hidden="true" />}
          className="w-full sm:w-auto"
        >
          Send message
        </Button>
        <p role="status" aria-live="polite" className="text-sm text-emerald-300">
          {submitted
            ? "Your email app should open with the message ready to send."
            : ""}
        </p>
      </div>
    </form>
  );
}
