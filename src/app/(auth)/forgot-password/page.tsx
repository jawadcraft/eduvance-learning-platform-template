import type { Metadata } from "next";
import { ForgotPasswordForm } from "@/features/auth/ForgotPasswordForm";

export const metadata: Metadata = {
  title: "Forgot password",
  description: "Reset your EDUVANCE password.",
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordForm />;
}
