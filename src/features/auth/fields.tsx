"use client";

import { useState } from "react";
import { AlertCircle, Eye, EyeOff, Lock } from "lucide-react";
import type { UseFormRegisterReturn } from "react-hook-form";

export function FormError({ children }: { children?: string }) {
  if (!children) return null;
  return (
    <p className="error-text">
      <AlertCircle aria-hidden="true" />
      {children}
    </p>
  );
}

export function PasswordField({
  id,
  label,
  registration,
  error,
  autoComplete = "current-password",
  hint,
}: {
  id: string;
  label: string;
  registration: UseFormRegisterReturn;
  error?: string;
  autoComplete?: string;
  hint?: string;
}) {
  const [show, setShow] = useState(false);
  return (
    <div className="field">
      <label className="label" htmlFor={id}>
        {label}
      </label>
      <div className="input-wrap">
        <Lock aria-hidden="true" />
        <input
          id={id}
          className="input has-suffix"
          type={show ? "text" : "password"}
          autoComplete={autoComplete}
          placeholder="••••••••"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
          {...registration}
        />
        <span className="input-suffix">
          <button
            type="button"
            className="btn-icon btn-icon-sm"
            onClick={() => setShow((value) => !value)}
            aria-label={show ? "Hide password" : "Show password"}
          >
            {show ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
          </button>
        </span>
      </div>
      {error ? (
        <p className="error-text" id={`${id}-error`}>
          <AlertCircle aria-hidden="true" />
          {error}
        </p>
      ) : hint ? (
        <p className="hint" id={`${id}-hint`}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}
