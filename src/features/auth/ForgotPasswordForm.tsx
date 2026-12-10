"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, Mail, MailCheck, Send } from "lucide-react";
import { FormError } from "@/features/auth/fields";

const schema = z.object({
  email: z.email("Enter a valid email address"),
});
type FormValues = z.infer<typeof schema>;

export function ForgotPasswordForm() {
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: { email: "" } });

  const onSubmit = async (values: FormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    setEmail(values.email);
    setSent(true);
  };

  if (sent) {
    return (
      <div className="auth-card">
        <div className="auth-success">
          <span className="success-glyph" aria-hidden="true">
            <MailCheck />
          </span>
          <h1 className="auth-title">Check your inbox.</h1>
          <p className="auth-sub" style={{ maxWidth: "38ch" }}>
            If an account exists for <strong style={{ color: "var(--ink)" }}>{email}</strong>, a reset
            link is on its way. It expires in 30 minutes.
          </p>
          <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap", justifyContent: "center" }}>
            <Link className="btn btn-primary" href="/reset-password">
              Open reset screen
            </Link>
            <button type="button" className="btn btn-secondary" onClick={() => setSent(false)}>
              Use a different email
            </button>
          </div>
          <p className="auth-foot">
            <Link href="/login">Back to sign in</Link>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-card">
      <span className="auth-kicker">
        <i /> Password help
      </span>
      <h1 className="auth-title">Reset your password.</h1>
      <p className="auth-sub">
        Enter the email you use for EDUVANCE and we will send a link to set a new password.
      </p>

      <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="field">
          <label className="label" htmlFor="forgot-email">
            Email
          </label>
          <div className="input-wrap">
            <Mail aria-hidden="true" />
            <input
              id="forgot-email"
              type="email"
              className="input"
              placeholder="you@example.com"
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              {...register("email")}
            />
          </div>
          <FormError>{errors.email?.message}</FormError>
        </div>
        <button className="btn btn-primary btn-lg btn-block" type="submit" disabled={isSubmitting}>
          {isSubmitting ? <span className="btn-spinner" aria-hidden="true" /> : <Send aria-hidden="true" />}
          {isSubmitting ? "Sending…" : "Send reset link"}
        </button>
      </form>

      <p className="auth-foot">
        <Link href="/login" className="link" style={{ display: "inline-flex", gap: 5, alignItems: "center" }}>
          <ArrowLeft size={13} aria-hidden="true" /> Back to sign in
        </Link>
      </p>
    </div>
  );
}
