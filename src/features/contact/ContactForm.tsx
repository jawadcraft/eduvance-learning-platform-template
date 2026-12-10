"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Send } from "lucide-react";
import { FormError } from "@/features/auth/fields";
import { useToastStore } from "@/store/useToastStore";

const topics = ["Courses", "Institutions", "Instructor application", "Billing", "Technical support"] as const;

const schema = z.object({
  name: z.string().min(2, "Tell us your name"),
  email: z.email("Enter a valid email address"),
  topic: z.enum(topics),
  message: z.string().min(20, "A little more detail helps us route it"),
});

type FormValues = z.infer<typeof schema>;

export function ContactForm() {
  const push = useToastStore((state) => state.push);
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", topic: "Courses", message: "" },
  });

  const onSubmit = async (values: FormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 650));
    push({
      tone: "success",
      title: "Message ready · demo",
      description: `A ${values.topic.toLowerCase()} note from ${values.name} was composed. No email was sent.`,
    });
    setSent(true);
  };

  if (sent) {
    return (
      <div className="contact-form-card" style={{ textAlign: "center", paddingBlock: 48 }}>
        <span
          style={{
            width: 48,
            height: 48,
            borderRadius: "50%",
            background: "var(--success-soft)",
            color: "var(--success)",
            display: "grid",
            placeItems: "center",
            margin: "0 auto 14px",
          }}
          aria-hidden="true"
        >
          <CheckCircle2 size={22} />
        </span>
        <h2 style={{ fontSize: "var(--text-xl)" }}>Message composed.</h2>
        <p style={{ color: "var(--ink-2)", fontSize: 13, marginTop: 6, maxWidth: "40ch", marginInline: "auto" }}>
          This is a demonstration: nothing was transmitted. In production this would reach the
          EDUVANCE support queue and you would get an email receipt.
        </p>
        <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 18 }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              setSent(false);
              reset();
            }}
          >
            Write another
          </button>
          <a className="btn btn-primary" href="/help">
            Browse the help center
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="contact-form-card">
      <h2 style={{ fontSize: "var(--text-xl)" }}>Write to us.</h2>
      <p style={{ color: "var(--ink-2)", fontSize: 13, marginTop: 4, marginBottom: 20 }}>
        A person reads every message. Include the course or institution name if it helps.
      </p>
      <form className="form-grid" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="field-row">
          <div className="field">
            <label className="label" htmlFor="contact-name">
              Name
            </label>
            <input
              id="contact-name"
              className="input"
              placeholder="Your name"
              aria-invalid={Boolean(errors.name)}
              {...register("name")}
            />
            <FormError>{errors.name?.message}</FormError>
          </div>
          <div className="field">
            <label className="label" htmlFor="contact-email">
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              className="input"
              placeholder="you@example.com"
              aria-invalid={Boolean(errors.email)}
              {...register("email")}
            />
            <FormError>{errors.email?.message}</FormError>
          </div>
        </div>

        <div className="field">
          <label className="label" htmlFor="contact-topic">
            What is this about?
          </label>
          <select id="contact-topic" className="select" {...register("topic")}>
            {topics.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label className="label" htmlFor="contact-message">
            Message
          </label>
          <textarea
            id="contact-message"
            className="textarea"
            placeholder="What are you trying to do? What have you tried?"
            aria-invalid={Boolean(errors.message)}
            {...register("message")}
          />
          <FormError>{errors.message?.message}</FormError>
        </div>

        <div className="row-between">
          <p className="hint" style={{ maxWidth: "36ch" }}>
            Demo form: your message stays in this browser.
          </p>
          <button className="btn btn-primary" type="submit" disabled={isSubmitting}>
            {isSubmitting ? <span className="btn-spinner" aria-hidden="true" /> : <Send aria-hidden="true" />}
            {isSubmitting ? "Sending…" : "Send message"}
          </button>
        </div>
      </form>
    </div>
  );
}
