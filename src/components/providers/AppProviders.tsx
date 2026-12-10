"use client";

import { useEffect, type ReactNode } from "react";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { Toaster } from "@/components/ui/Toaster";
import { useAppStore } from "@/store/useAppStore";

export function AppProviders({ children }: { children: ReactNode }) {
  useEffect(() => {
    // Rehydrate client state after mount so server and client markup always agree.
    void useAppStore.persist.rehydrate();
  }, []);

  return (
    <ThemeProvider>
      {children}
      <Toaster />
    </ThemeProvider>
  );
}
