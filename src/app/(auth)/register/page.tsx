import type { Metadata } from "next";
import { RegisterForm } from "@/features/auth/RegisterForm";

export const metadata: Metadata = {
  title: "Create an account",
  description: "Join EDUVANCE as a student or instructor.",
};

export default function RegisterPage() {
  return <RegisterForm />;
}
