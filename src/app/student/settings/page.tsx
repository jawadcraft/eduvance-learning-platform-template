import type { Metadata } from "next";
import { SettingsPanels } from "@/features/account/SettingsPanels";

export const metadata: Metadata = { title: "Settings" };

export default function StudentSettingsPage() {
  return <SettingsPanels role="student" />;
}
