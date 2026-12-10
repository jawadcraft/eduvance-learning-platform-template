import type { CalendarEvent } from "@/types";

export const calendarEvents: CalendarEvent[] = [
  { id: "evt-1", title: "Design systems office hours", date: "2026-12-02", time: "16:00", kind: "live", course: "Design Systems That Scale", location: "Live room 1" },
  { id: "evt-2", date: "2026-12-05", title: "Study week audit due", time: "23:59", kind: "assignment", course: "The Psychology of Learning" },
  { id: "evt-3", title: "Voice audit due", date: "2026-12-06", time: "23:59", kind: "assignment", course: "Brand Voice & Editorial Strategy" },
  { id: "evt-4", title: "Behavioral economics live workshop", date: "2026-12-08", time: "18:00", kind: "live", course: "Behavioral Economics for Product Teams", location: "Live room 2" },
  { id: "evt-5", title: "Onboarding redesign due", date: "2026-12-08", time: "23:59", kind: "assignment", course: "Behavioral Economics for Product Teams" },
  { id: "evt-6", title: "Financial modeling clinic", date: "2026-12-10", time: "18:30", kind: "live", course: "Financial Modeling for Founders", location: "Live room 1" },
  { id: "evt-7", title: "12-month operating model due", date: "2026-12-10", time: "23:59", kind: "assignment", course: "Financial Modeling for Founders" },
  { id: "evt-8", title: "Rebuild a bad chart due", date: "2026-12-12", time: "23:59", kind: "assignment", course: "Data Storytelling with Python" },
  { id: "evt-9", title: "Data storytelling critique", date: "2026-12-13", time: "15:00", kind: "live", course: "Data Storytelling with Python", location: "Live room 3" },
  { id: "evt-10", title: "Token architecture audit due", date: "2026-12-14", time: "23:59", kind: "assignment", course: "Design Systems That Scale" },
  { id: "evt-11", title: "Matrix problem set due", date: "2026-12-15", time: "23:59", kind: "assignment", course: "Linear Algebra, Intuitively" },
  { id: "evt-12", title: "Linear algebra midterm", date: "2026-12-16", time: "10:00", kind: "exam", course: "Linear Algebra, Intuitively" },
  { id: "evt-13", title: "Authenticated dashboard due", date: "2026-12-18", time: "23:59", kind: "assignment", course: "Fullstack Engineering with Next.js" },
  { id: "evt-14", title: "AI flow critique due", date: "2026-12-20", time: "23:59", kind: "assignment", course: "Designing AI Products" },
  { id: "evt-15", title: "Short story workshop", date: "2026-12-21", time: "17:00", kind: "live", course: "Creative Writing: The Short Form", location: "Live room 2" },
  { id: "evt-16", title: "900-word story due", date: "2026-12-22", time: "23:59", kind: "assignment", course: "Creative Writing: The Short Form" },
  { id: "evt-17", title: "Winter term break begins", date: "2026-12-24", time: "All day", kind: "course" },
  { id: "evt-18", title: "Spanish conversation table", date: "2026-12-11", time: "14:00", kind: "live", course: "Spanish Conversation Foundations", location: "Live room 4" },
  { id: "evt-19", title: "Spring term enrollment opens", date: "2027-01-05", time: "09:00", kind: "course" },
  { id: "evt-20", title: "Capstone presentations", date: "2027-01-14", time: "13:00", kind: "exam", course: "Design Systems That Scale" },
];

export const eventsByDate = (iso: string): CalendarEvent[] => calendarEvents.filter((event) => event.date === iso);

export const upcomingEvents = calendarEvents
  .filter((event) => event.date >= "2026-12-10")
  .sort((a, b) => a.date.localeCompare(b.date));
