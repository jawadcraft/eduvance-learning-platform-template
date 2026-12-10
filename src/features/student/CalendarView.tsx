"use client";

import { useMemo, useState } from "react";
import {
  BookOpen,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Clock,
  Download,
  FileQuestion,
  MapPin,
  Mic,
  MicOff,
  PhoneOff,
  Video,
  VideoOff,
} from "lucide-react";
import type { CalendarEvent } from "@/types";
import { calendarEvents } from "@/data/events";
import { useToastStore } from "@/store/useToastStore";
import { Modal } from "@/components/ui/Overlays";
import { formatDate } from "@/lib/utils";

// Anchored to the demo dataset so the calendar always tells a coherent story.
const TODAY = new Date(2026, 11, 10);
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const DOW = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const FILTERS = [
  { value: "all", label: "Everything" },
  { value: "assignment", label: "Assignments" },
  { value: "live", label: "Live classes" },
  { value: "exam", label: "Exams" },
  { value: "course", label: "Course events" },
] as const;

const iso = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
const addDays = (date: Date, days: number) => {
  const next = new Date(date);
  next.setDate(date.getDate() + days);
  return next;
};
const startOfWeek = (date: Date) => {
  const offset = (date.getDay() + 6) % 7;
  return addDays(date, -offset);
};
const monthMatrix = (cursor: Date) => {
  const first = new Date(cursor.getFullYear(), cursor.getMonth(), 1);
  const start = startOfWeek(first);
  return Array.from({ length: 42 }, (_, index) => addDays(start, index));
};

const kindIcon = {
  assignment: ClipboardList,
  live: Video,
  exam: FileQuestion,
  course: BookOpen,
};

export function CalendarView() {
  const push = useToastStore((state) => state.push);
  const [view, setView] = useState<"month" | "week" | "agenda">("month");
  const [cursor, setCursor] = useState(new Date(2026, 11, 1));
  const [selected, setSelected] = useState(TODAY);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["value"]>("all");
  const [detail, setDetail] = useState<CalendarEvent | null>(null);
  const [joined, setJoined] = useState(false);
  const [micOn, setMicOn] = useState(true);
  const [cameraOn, setCameraOn] = useState(false);

  const events = useMemo(
    () => calendarEvents.filter((event) => filter === "all" || event.kind === filter),
    [filter],
  );
  const eventsFor = (date: Date) => events.filter((event) => event.date === iso(date)).sort((a, b) => a.time.localeCompare(b.time));
  const selectedEvents = eventsFor(selected);
  const nextLive = events.find((event) => event.kind === "live" && event.date >= iso(TODAY));

  const days = monthMatrix(cursor);
  const weekStart = startOfWeek(cursor);
  const weekDays = Array.from({ length: 7 }, (_, index) => addDays(weekStart, index));

  const agendaGroups = useMemo(() => {
    const map = new Map<string, CalendarEvent[]>();
    [...events]
      .filter((event) => {
        const date = new Date(event.date + "T12:00:00");
        return date.getFullYear() === cursor.getFullYear() && date.getMonth() === cursor.getMonth();
      })
      .sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`))
      .forEach((event) => {
        const list = map.get(event.date) ?? [];
        list.push(event);
        map.set(event.date, list);
      });
    return Array.from(map.entries());
  }, [events, cursor]);

  const shift = (direction: number) => {
    if (view === "week") setCursor((date) => addDays(date, direction * 7));
    else setCursor((date) => new Date(date.getFullYear(), date.getMonth() + direction, 1));
  };

  const downloadIcs = (event: CalendarEvent) => {
    const stamp = event.date.replace(/-/g, "");
    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//EDUVANCE//Calendar//EN",
      "BEGIN:VEVENT",
      `UID:${event.id}@eduvance.example`,
      `DTSTAMP:${stamp}T090000`,
      `DTSTART:${stamp}T090000`,
      `SUMMARY:${event.title}`,
      event.course ? `DESCRIPTION:${event.course}` : "",
      event.location ? `LOCATION:${event.location}` : "",
      "END:VEVENT",
      "END:VCALENDAR",
    ].filter(Boolean);
    const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `eduvance-${event.id}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    push({ tone: "success", title: "Calendar file downloaded", description: "Open it with your calendar app." });
  };

  return (
    <div className="calendar-shell">
      <div className="stack">
        <div className="card calendar-card">
          <div className="calendar-toolbar">
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <button type="button" className="btn-icon" onClick={() => shift(-1)} aria-label="Previous period">
                <ChevronLeft aria-hidden="true" />
              </button>
              <span className="calendar-month" aria-live="polite">
                {MONTHS[cursor.getMonth()]} {cursor.getFullYear()}
              </span>
              <button type="button" className="btn-icon" onClick={() => shift(1)} aria-label="Next period">
                <ChevronRight aria-hidden="true" />
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  setCursor(new Date(2026, 11, 1));
                  setSelected(TODAY);
                }}
              >
                Today
              </button>
            </div>
            <div className="segmented" role="group" aria-label="Calendar view">
              {(["month", "week", "agenda"] as const).map((value) => (
                <button key={value} type="button" aria-pressed={view === value} onClick={() => setView(value)}>
                  {value.charAt(0).toUpperCase() + value.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginBottom: 12 }}>
            {FILTERS.map((item) => (
              <button
                key={item.value}
                type="button"
                className="chip"
                aria-pressed={filter === item.value}
                onClick={() => setFilter(item.value)}
              >
                {item.label}
              </button>
            ))}
          </div>

          {view === "month" ? (
            <div className="calendar-grid" role="grid" aria-label={`${MONTHS[cursor.getMonth()]} ${cursor.getFullYear()} calendar`}>
              {DOW.map((day) => (
                <div className="calendar-dow" key={day} role="columnheader">
                  {day}
                </div>
              ))}
              {days.map((day) => {
                const dayEvents = eventsFor(day);
                const otherMonth = day.getMonth() !== cursor.getMonth();
                const isToday = iso(day) === iso(TODAY);
                const isSelected = iso(day) === iso(selected);
                return (
                  <div
                    key={iso(day)}
                    className={`calendar-day${otherMonth ? " is-muted" : ""}${isToday ? " is-today" : ""}${isSelected ? " is-selected" : ""}${dayEvents.length ? " has-events" : ""}`}
                    onClick={() => setSelected(day)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") setSelected(day);
                    }}
                    role="gridcell"
                    tabIndex={0}
                    aria-selected={isSelected}
                    aria-label={`${formatDate(iso(day))}, ${dayEvents.length} events`}
                  >
                    <span className="day-num">{day.getDate()}</span>
                    {dayEvents.slice(0, 2).map((event) => (
                      <button
                        key={event.id}
                        type="button"
                        className="cal-event"
                        data-kind={event.kind}
                        onClick={(clickEvent) => {
                          clickEvent.stopPropagation();
                          setDetail(event);
                          setJoined(false);
                        }}
                      >
                        {event.title}
                      </button>
                    ))}
                    {dayEvents.length > 2 ? <span className="more-events">+{dayEvents.length - 2} more</span> : null}
                  </div>
                );
              })}
            </div>
          ) : null}

          {view === "week" ? (
            <div className="calendar-grid week-grid" role="grid" aria-label="Week view">
              {weekDays.map((day) => (
                <div className="calendar-dow" key={`h-${iso(day)}`} role="columnheader">
                  {DOW[(day.getDay() + 6) % 7]} {day.getDate()}
                </div>
              ))}
              {weekDays.map((day) => {
                const dayEvents = eventsFor(day);
                return (
                  <div
                    key={iso(day)}
                    className={`calendar-day${iso(day) === iso(TODAY) ? " is-today" : ""}${iso(day) === iso(selected) ? " is-selected" : ""}${dayEvents.length ? " has-events" : ""}`}
                    onClick={() => setSelected(day)}
                    role="gridcell"
                    tabIndex={0}
                    onKeyDown={(event) => { if (event.key === "Enter") setSelected(day); }}
                  >
                    <span className="day-num">{day.getDate()}</span>
                    {dayEvents.map((event) => (
                      <button
                        key={event.id}
                        type="button"
                        className="cal-event"
                        data-kind={event.kind}
                        onClick={(clickEvent) => {
                          clickEvent.stopPropagation();
                          setDetail(event);
                          setJoined(false);
                        }}
                      >
                        {event.time} · {event.title}
                      </button>
                    ))}
                  </div>
                );
              })}
            </div>
          ) : null}

          {view === "agenda" ? (
            <div className="agenda-list">
              {agendaGroups.length ? (
                agendaGroups.map(([date, items]) => (
                  <div className="agenda-group" key={date}>
                    <div className="agenda-date">
                      <strong>{formatDate(date)}</strong>
                      <span>{items.length} events</span>
                    </div>
                    {items.map((event) => {
                      const Icon = kindIcon[event.kind];
                      return (
                        <button
                          key={event.id}
                          type="button"
                          className="agenda-row"
                          onClick={() => {
                            setDetail(event);
                            setJoined(false);
                          }}
                        >
                          <span className="feed-glyph" data-tone={event.kind === "live" ? "primary" : event.kind === "exam" ? "danger" : "warning"}>
                            <Icon aria-hidden="true" />
                          </span>
                          <span className="grow" style={{ textAlign: "left" }}>
                            <span className="row-title" style={{ display: "block" }}>{event.title}</span>
                            <span className="row-sub">{event.course ?? "EDUVANCE"} · {event.time}</span>
                          </span>
                          <span className="badge badge-neutral">{event.kind}</span>
                        </button>
                      );
                    })}
                  </div>
                ))
              ) : (
                <p style={{ fontSize: 13, color: "var(--ink-2)", padding: "24px 0" }}>
                  Nothing scheduled this month with the current filter.
                </p>
              )}
            </div>
          ) : null}
        </div>
      </div>

      <aside className="stack" aria-label="Day details">
        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">{formatDate(iso(selected))}</h2>
              <p className="card-subtitle">
                {selectedEvents.length} {selectedEvents.length === 1 ? "event" : "events"} scheduled
              </p>
            </div>
            <CalendarDays size={16} style={{ color: "var(--ink-3)" }} aria-hidden="true" />
          </div>
          <div className="card-body">
            {selectedEvents.length ? (
              selectedEvents.map((event) => {
                const Icon = kindIcon[event.kind];
                return (
                  <button
                    key={event.id}
                    type="button"
                    className="agenda-row"
                    onClick={() => {
                      setDetail(event);
                      setJoined(false);
                    }}
                  >
                    <span className="feed-glyph" data-tone={event.kind === "live" ? "primary" : event.kind === "exam" ? "danger" : "warning"}>
                      <Icon aria-hidden="true" />
                    </span>
                    <span className="grow" style={{ textAlign: "left" }}>
                      <span className="row-title" style={{ display: "block" }}>{event.title}</span>
                      <span className="row-sub">{event.time} · {event.course ?? "EDUVANCE"}</span>
                    </span>
                  </button>
                );
              })
            ) : (
              <p style={{ fontSize: 12, color: "var(--ink-3)" }}>Nothing on this day. A rare free square.</p>
            )}
          </div>
        </div>

        {nextLive ? (
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Next live class</h2>
              <span className="live-pill">Live</span>
            </div>
            <div className="card-body">
              <div className="live-card">
                <div className="live-top">
                  <span className="live-time">{nextLive.time}</span>
                  <span className="badge badge-primary">{formatDate(nextLive.date)}</span>
                </div>
                <p className="live-title">{nextLive.title}</p>
                <div className="live-meta">
                  <span>
                    <BookOpen aria-hidden="true" /> {nextLive.course}
                  </span>
                  <span>
                    <MapPin aria-hidden="true" /> {nextLive.location}
                  </span>
                </div>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => {
                    setDetail(nextLive);
                    setJoined(false);
                  }}
                >
                  View session
                </button>
              </div>
            </div>
          </div>
        ) : null}

        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Legend</h2>
          </div>
          <div className="card-body" style={{ display: "flex", flexDirection: "column", gap: 7, fontSize: 11, color: "var(--ink-2)" }}>
            {[
              ["assignment", "Assignment deadline", "var(--warning)"],
              ["live", "Live class", "var(--primary)"],
              ["exam", "Exam", "var(--danger)"],
              ["course", "Course event", "var(--accent)"],
            ].map(([kind, label, color]) => (
              <span key={kind} style={{ display: "flex", alignItems: "center", gap: 7 }}>
                <i style={{ width: 7, height: 7, borderRadius: 2, background: color }} /> {label}
              </span>
            ))}
          </div>
        </div>
      </aside>

      <Modal
        open={Boolean(detail)}
        onClose={() => setDetail(null)}
        title={detail?.title ?? "Event"}
        description={detail ? `${formatDate(detail.date)} · ${detail.time}` : undefined}
        footer={
          detail ? (
            <>
              <button type="button" className="btn btn-secondary" onClick={() => downloadIcs(detail)}>
                <Download aria-hidden="true" /> Add to calendar
              </button>
              {detail.kind === "live" ? (
                joined ? (
                  <button type="button" className="btn btn-danger" onClick={() => setJoined(false)}>
                    <PhoneOff aria-hidden="true" /> Leave session
                  </button>
                ) : (
                  <button type="button" className="btn btn-primary" onClick={() => setJoined(true)}>
                    <Video aria-hidden="true" /> Join session
                  </button>
                )
              ) : (
                <button type="button" className="btn btn-primary" onClick={() => setDetail(null)}>
                  Done
                </button>
              )}
            </>
          ) : null
        }
      >
        {detail ? (
          <div className="stack">
            <div className="row-between">
              <span className="badge badge-neutral" style={{ textTransform: "capitalize" }}>{detail.kind}</span>
              <span style={{ fontSize: 11, color: "var(--ink-3)" }}>{detail.course}</span>
            </div>
            <div className="list-rows">
              <div className="list-row">
                <span className="feed-glyph">
                  <Clock aria-hidden="true" />
                </span>
                <div className="grow">
                  <div className="row-title">{detail.time}</div>
                  <div className="row-sub">{formatDate(detail.date)}</div>
                </div>
              </div>
              {detail.location ? (
                <div className="list-row">
                  <span className="feed-glyph">
                    <MapPin aria-hidden="true" />
                  </span>
                  <div className="grow">
                    <div className="row-title">{detail.location}</div>
                    <div className="row-sub">Meeting room · link available 15 minutes before</div>
                  </div>
                </div>
              ) : null}
            </div>

            {detail.kind === "live" && joined ? (
              <div className="live-room">
                <div className="live-room-stage">
                  <span className="live-pill">Connected</span>
                  <div className="live-room-tile">
                    <VideoOff size={22} aria-hidden="true" />
                    <span>Camera {cameraOn ? "on" : "off"} · waiting room</span>
                  </div>
                  <p style={{ fontSize: 10, color: "rgba(244,245,251,.55)" }}>
                    Simulated session. No media is transmitted.
                  </p>
                </div>
                <div className="live-room-controls">
                  <button type="button" className={micOn ? "" : "is-off"} onClick={() => setMicOn((value) => !value)} aria-label={micOn ? "Mute" : "Unmute"}>
                    {micOn ? <Mic aria-hidden="true" /> : <MicOff aria-hidden="true" />}
                  </button>
                  <button type="button" className={cameraOn ? "" : "is-off"} onClick={() => setCameraOn((value) => !value)} aria-label={cameraOn ? "Turn camera off" : "Turn camera on"}>
                    {cameraOn ? <Video aria-hidden="true" /> : <VideoOff aria-hidden="true" />}
                  </button>
                  <button type="button" className="is-off" onClick={() => setJoined(false)} aria-label="Leave">
                    <PhoneOff aria-hidden="true" />
                  </button>
                </div>
              </div>
            ) : null}

            {detail.kind === "assignment" ? (
              <div className="inline-alert" data-tone="warning">
                <ClipboardList aria-hidden="true" />
                <span>Deliverable due by {detail.time}. Open the assignment for the brief and submission.</span>
              </div>
            ) : null}
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
