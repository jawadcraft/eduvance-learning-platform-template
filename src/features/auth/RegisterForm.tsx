"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { GraduationCap, Info, Mail, Presentation, User, UserPlus } from "lucide-react";
import { useToastStore } from "@/store/useToastStore";
import { FormError, PasswordField } from "@/features/auth/fields";

const schema = z.object({
  name: z.string().min(2, "Tell us your name"),
  email: z.email("Enter a valid email address"),
  password: z.string().min(8, "Use at least 8 characters"),
  terms: z.boolean().refine((value) => value, "Please accept the terms to continue"),
});

type FormValues = z.infer<typeof schema>;

export function RegisterForm() {
  const router = useRouter();
  const push = useToastStore((state) => state.push);
  const [role, setRole] = useState<"student" | "instructor">("student");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", password: "", terms: false },
  });

  const onSubmit = async (values: FormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 750));
    push({
      tone: "success",
      title: "Account created · demo mode",
      description: `Welcome, ${values.name.split(" ")[0]}. Opening the ${role} workspace.`,
    });
    router.push(role === "instructor" ? "/instructor/dashboard" : "/student/dashboard");
  };

  return (
    <div className="auth-card">
      <span className="auth-kicker">
        <i /> New account
      </span>
      <h1 className="auth-title">Start learning, or start teaching.</h1>
      <p className="auth-sub">
        One account, two possible rooms. You can switch workspace later from the sidebar.
      </p>

      <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="field">
          <span className="label">I am joining as</span>
          <div className="role-picker" style={{ gridTemplateColumns: "1fr 1fr" }} role="group" aria-label="Account type">
            <button
              type="button"
              className="role-option"
              aria-pressed={role === "student"}
              onClick={() => setRole("student")}
            >
              <GraduationCap aria-hidden="true" /> Student
            </button>
            <button
              type="button"
              className="role-option"
              aria-pressed={role === "instructor"}
              onClick={() => setRole("instructor")}
            >
              <Presentation aria-hidden="true" /> Instructor
            </button>
          </div>
        </div>

        <div className="field">
          <label className="label" htmlFor="register-name">
            Full name
          </label>
          <div className="input-wrap">
            <User aria-hidden="true" />
            <input
              id="register-name"
              className="input"
              placeholder="Ayesha Khan"
              autoComplete="name"
              aria-invalid={Boolean(errors.name)}
              {...register("name")}
            />
          </div>
          <FormError>{errors.name?.message}</FormError>
        </div>

        <div className="field">
          <label className="label" htmlFor="register-email">
            Email
          </label>
          <div className="input-wrap">
            <Mail aria-hidden="true" />
            <input
              id="register-email"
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

        <PasswordField
          id="register-password"
          label="Password"
          registration={register("password")}
          error={errors.password?.message}
          autoComplete="new-password"
          hint="At least 8 characters. A passphrase you remember beats a symbol soup."
        />

        <div className="field">
          <label className="check">
            <input type="checkbox" {...register("terms")} />
            <span>
              I agree to the <Link href="/about" style={{ color: "var(--primary)" }}>terms of use</Link> and{" "}
              <Link href="/about" style={{ color: "var(--primary)" }}>privacy policy</Link>.
            </span>
          </label>
          <FormError>{errors.terms?.message}</FormError>
        </div>

        <button className="btn btn-primary btn-lg btn-block" type="submit" disabled={isSubmitting}>
          {isSubmitting ? <span className="btn-spinner" aria-hidden="true" /> : <UserPlus aria-hidden="true" />}
          {isSubmitting ? "Creating account…" : "Create account"}
        </button>
      </form>

      <div className="auth-demo">
        <Info aria-hidden="true" />
        <span>
          <strong>Demo registration.</strong> Nothing is sent to a server and no account is stored
          beyond this browser session.
        </span>
      </div>

      <p className="auth-foot">
        Already have an account? <Link href="/login">Sign in</Link>
      </p>
    </div>
  );
}
