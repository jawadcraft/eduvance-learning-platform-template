"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { GraduationCap, Info, LogIn, Mail, Presentation, ShieldCheck } from "lucide-react";
import type { Role } from "@/types";
import { useToastStore } from "@/store/useToastStore";
import { FormError, PasswordField } from "@/features/auth/fields";

const schema = z.object({
  email: z.email("Enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  remember: z.boolean().optional(),
});

type FormValues = z.infer<typeof schema>;

const roles: { value: Role; label: string; icon: typeof GraduationCap }[] = [
  { value: "student", label: "Student", icon: GraduationCap },
  { value: "instructor", label: "Instructor", icon: Presentation },
  { value: "admin", label: "Admin", icon: ShieldCheck },
];

export function LoginForm() {
  const router = useRouter();
  const push = useToastStore((state) => state.push);
  const [role, setRole] = useState<Role>("student");
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "", remember: true },
  });

  const onSubmit = async (values: FormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 650));
    push({
      tone: "success",
      title: "Signed in · demo mode",
      description: `Opening the ${role} workspace as ${values.email}.`,
    });
    router.push(`/${role}/dashboard`);
  };

  return (
    <div className="auth-card">
      <span className="auth-kicker">
        <i /> Account access
      </span>
      <h1 className="auth-title">Welcome back.</h1>
      <p className="auth-sub">
        Sign in to your learning workspace. This is a demo experience, so no real credentials are
        required.
      </p>

      <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="field">
          <label className="label" htmlFor="login-email">
            Email
          </label>
          <div className="input-wrap">
            <Mail aria-hidden="true" />
            <input
              id="login-email"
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
          id="login-password"
          label="Password"
          registration={register("password")}
          error={errors.password?.message}
        />

        <div className="auth-row">
          <label className="check">
            <input type="checkbox" {...register("remember")} /> Keep me signed in
          </label>
          <Link className="link" href="/forgot-password">
            Forgot password?
          </Link>
        </div>

        <div className="field">
          <span className="label">Preview workspace</span>
          <div className="role-picker" role="group" aria-label="Choose a workspace to preview">
            {roles.map((option) => {
              const Icon = option.icon;
              return (
                <button
                  key={option.value}
                  type="button"
                  className="role-option"
                  aria-pressed={role === option.value}
                  onClick={() => setRole(option.value)}
                >
                  <Icon aria-hidden="true" />
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <button className="btn btn-primary btn-lg btn-block" type="submit" disabled={isSubmitting}>
          {isSubmitting ? <span className="btn-spinner" aria-hidden="true" /> : <LogIn aria-hidden="true" />}
          {isSubmitting ? "Signing in…" : "Sign in"}
        </button>
      </form>

      <div className="auth-demo">
        <Info aria-hidden="true" />
        <span>
          <strong>Simulated authentication.</strong> No account is created and no credentials leave
          this browser. Choose a workspace above to explore its interface.
        </span>
      </div>

      <p className="auth-foot">
        New to EDUVANCE? <Link href="/register">Create an account</Link>
      </p>
    </div>
  );
}
