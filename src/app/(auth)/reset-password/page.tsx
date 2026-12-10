import type { Metadata } from "next";
import { ResetPasswordForm } from "@/features/auth/ResetPasswordForm";

export const metadata: Metadata = {
  title: "Reset password",
  description: "Choose a new password for your EDUVANCE account.",
};

export default function ResetPasswordPage() {
  return <ResetPasswordForm />;
}
