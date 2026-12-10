import type { Metadata } from "next";
import { LoginForm } from "@/features/auth/LoginForm";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to your EDUVANCE learning workspace.",
};

export default function LoginPage() {
  return <LoginForm />;
}
