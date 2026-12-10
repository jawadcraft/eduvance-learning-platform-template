import type { Metadata } from "next";
import { CalendarView } from "@/features/student/CalendarView";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Calendar",
  description: "Assignments, live classes, exams, and course events in one calendar.",
};

export default function CalendarPage() {
  return (
    <>
      <PageHeader
        title="Calendar"
        description="Deadlines, live sessions, and exams across every course. Filter by what matters this week."
      />
      <CalendarView />
    </>
  );
}
