"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { PasswordField } from "@/features/auth/fields";

const schema = z
  .object({
    password: z.string().min(8, "Use at least 8 characters"),
    confirm: z.string(),
  })
  .refine((values) => values.password === values.confirm, {
    message: "Passwords do not match",
    path: ["confirm"],
  });

type FormValues = z.infer<typeof schema>;

export function ResetPasswordForm() {
  const [done, setDone] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: { password: "", confirm: "" } });

  const onSubmit = async () => {
    await new Promise((resolve) => setTimeout(resolve, 650));
    setDone(true);
  };

  if (done) {
    return (
      <div className="auth-card">
        <div className="auth-success">
          <span className="success-glyph" aria-hidden="true">
            <CheckCircle2 />
          </span>
          <h1 className="auth-title">Password updated.</h1>
          <p className="auth-sub" style={{ maxWidth: "36ch" }}>
            Your new password has been set for this demo session. Sign in to continue where you left
            off.
          </p>
          <Link href="/login" className="btn btn-primary" style={{ marginTop: 12 }}>
            Sign in
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-card">
      <span className="auth-kicker">
        <i /> Password help
      </span>
      <h1 className="auth-title">Choose a new password.</h1>
      <p className="auth-sub">
        Make it something you will remember. Long and plain beats short and cryptic.
      </p>

      <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <PasswordField
          id="reset-password"
          label="New password"
          registration={register("password")}
          error={errors.password?.message}
          autoComplete="new-password"
          hint="At least 8 characters."
        />
        <PasswordField
          id="reset-confirm"
          label="Confirm password"
          registration={register("confirm")}
          error={errors.confirm?.message}
          autoComplete="new-password"
        />
        <div className="auth-demo" style={{ marginTop: 0 }}>
          <ShieldCheck aria-hidden="true" />
          <span>
            This screen is part of a frontend demonstration. No password is stored or transmitted.
          </span>
        </div>
        <button className="btn btn-primary btn-lg btn-block" type="submit" disabled={isSubmitting}>
          {isSubmitting ? <span className="btn-spinner" aria-hidden="true" /> : <ShieldCheck aria-hidden="true" />}
          {isSubmitting ? "Updating…" : "Update password"}
        </button>
      </form>

      <p className="auth-foot">
        <Link href="/login">Back to sign in</Link>
      </p>
    </div>
  );
}
