"use client";

import { useState } from "react";
import { CalendarPlus, Copy, GraduationCap, Mic, MicOff, PhoneOff, Video, VideoOff } from "lucide-react";
import { studioLiveClasses, type StudioLiveClass } from "@/data/instructor-studio";
import { useToastStore } from "@/store/useToastStore";
import { formatDate } from "@/lib/utils";
import { PageHeader } from "@/components/ui/PageHeader";
import { Tabs } from "@/components/ui/Tabs";
import { Modal } from "@/components/ui/Overlays";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { EmptyState } from "@/components/ui/Feedback";

export default function InstructorLiveClassesPage() {
  const push = useToastStore((state) => state.push);
  const [rows, setRows] = useState<StudioLiveClass[]>(studioLiveClasses);
  const [tab, setTab] = useState("upcoming");
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [joinTarget, setJoinTarget] = useState<StudioLiveClass | null>(null);
  const [joined, setJoined] = useState(false);
  const [micOn, setMicOn] = useState(true);
  const [cameraOn, setCameraOn] = useState(true);
  const [form, setForm] = useState({ title: "", date: "", time: "", duration: "60 min", capacity: "50" });

  const visible = rows.filter((row) => (tab === "upcoming" ? row.status === "upcoming" : row.status === "past"));

  const schedule = () => {
    if (form.title.trim().length < 3 || !form.date || !form.time) {
      push({ tone: "warning", title: "Missing details", description: "A title, date, and time are required." });
      return;
    }
    setRows((current) => [
      {
        id: `slc-${Date.now()}`,
        title: form.title.trim(),
        course: "Design Systems That Scale",
        date: form.date,
        time: form.time,
        duration: form.duration,
        attendees: 0,
        capacity: Number(form.capacity) || 50,
        status: "upcoming",
        room: "Live room 1",
      },
      ...current,
    ]);
    setForm({ title: "", date: "", time: "", duration: "60 min", capacity: "50" });
    setScheduleOpen(false);
    push({ tone: "success", title: "Class scheduled · demo", description: "No calendar invitations were sent." });
  };

  return (
    <>
      <PageHeader
        title="Live classes"
        description="Office hours, workshops, and critiques. Schedule sessions and open the room when it is time."
        actions={
          <button type="button" className="btn btn-primary" onClick={() => setScheduleOpen(true)}>
            <CalendarPlus aria-hidden="true" /> Schedule class
          </button>
        }
      />

      <Tabs
        ariaLabel="Live class groups"
        value={tab}
        onChange={setTab}
        items={[
          { value: "upcoming", label: "Upcoming", count: rows.filter((row) => row.status === "upcoming").length },
          { value: "past", label: "Past sessions", count: rows.filter((row) => row.status === "past").length },
        ]}
      />

      <div className="live-grid" style={{ paddingTop: 18 }}>
        {visible.length ? (
          visible.map((session) => (
            <article className="card" key={session.id}>
              <div className="card-body" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <div className="row-between">
                  <span className={`badge ${session.status === "upcoming" ? "badge-primary" : "badge-neutral"}`}>
                    {session.status === "upcoming" ? "Upcoming" : "Recorded"}
                  </span>
                  <span style={{ fontSize: 11, color: "var(--ink-3)" }}>
                    {formatDate(session.date)} · {session.time}
                  </span>
                </div>
                <h3 style={{ fontSize: "var(--text-md)", letterSpacing: "var(--tracking-snug)" }}>{session.title}</h3>
                <p style={{ fontSize: 11, color: "var(--ink-3)" }}>{session.course}</p>
                <div className="live-meta">
                  <span>
                    <Video aria-hidden="true" /> {session.room}
                  </span>
                  <span>
                    <GraduationCap aria-hidden="true" /> {session.attendees}/{session.capacity} seats
                  </span>
                  <span>{session.duration}</span>
                </div>
                {session.attendees > 0 ? (
                  <div className="progress" aria-hidden="true">
                    <div className="progress-bar" style={{ width: `${Math.round((session.attendees / session.capacity) * 100)}%` }} />
                  </div>
                ) : null}
                <div style={{ display: "flex", gap: 6, marginTop: 2 }}>
                  {session.status === "upcoming" ? (
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => {
                        setJoinTarget(session);
                        setJoined(false);
                      }}
                    >
                      <Video aria-hidden="true" /> Open room
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => push({ tone: "info", title: "Recording", description: "Recordings are attached to the course resources." })}
                    >
                      View recording
                    </button>
                  )}
                  <button
                    type="button"
                    className="btn-icon"
                    aria-label="Copy meeting link"
                    onClick={() => {
                      navigator.clipboard?.writeText(`https://meet.eduvance.example/${session.id}`);
                      push({ tone: "success", title: "Meeting link copied" });
                    }}
                  >
                    <Copy aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))
        ) : (
          <div className="card" style={{ gridColumn: "1 / -1" }}>
            <EmptyState
              icon={<Video />}
              title="No sessions here"
              description="Schedule a class to see it in this list. Past sessions keep their attendance record."
              action={
                <button type="button" className="btn btn-secondary" onClick={() => setScheduleOpen(true)}>
                  Schedule class
                </button>
              }
            />
          </div>
        )}
      </div>

      <Modal
        open={scheduleOpen}
        onClose={() => setScheduleOpen(false)}
        title="Schedule a live class"
        description="A room is created for the session. Invitations are simulated in this demo."
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setScheduleOpen(false)}>
              Cancel
            </button>
            <button type="button" className="btn btn-primary" onClick={schedule}>
              Schedule class
            </button>
          </>
        }
      >
        <div className="stack">
          <div className="field">
            <label className="label" htmlFor="lc-title">Title</label>
            <input id="lc-title" className="input" placeholder="e.g. Token audit clinic" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} />
          </div>
          <div className="field-row">
            <div className="field">
              <label className="label" htmlFor="lc-date">Date</label>
              <input id="lc-date" className="input" type="date" value={form.date} onChange={(event) => setForm({ ...form, date: event.target.value })} />
            </div>
            <div className="field">
              <label className="label" htmlFor="lc-time">Time</label>
              <input id="lc-time" className="input" type="time" value={form.time} onChange={(event) => setForm({ ...form, time: event.target.value })} />
            </div>
          </div>
          <div className="field-row">
            <div className="field">
              <label className="label" htmlFor="lc-duration">Duration</label>
              <select id="lc-duration" className="select" value={form.duration} onChange={(event) => setForm({ ...form, duration: event.target.value })}>
                <option>45 min</option>
                <option>60 min</option>
                <option>75 min</option>
                <option>90 min</option>
              </select>
            </div>
            <div className="field">
              <label className="label" htmlFor="lc-capacity">Capacity</label>
              <input id="lc-capacity" className="input" type="number" value={form.capacity} onChange={(event) => setForm({ ...form, capacity: event.target.value })} />
            </div>
          </div>
          <div className="panel" style={{ fontSize: 11, color: "var(--ink-2)", lineHeight: 1.55 }}>
            Upcoming session is added to the list immediately. Students would see it in their calendar in production.
          </div>
        </div>
      </Modal>

      <Modal
        open={Boolean(joinTarget)}
        onClose={() => {
          setJoinTarget(null);
          setJoined(false);
        }}
        title={joinTarget?.title ?? "Live room"}
        description={joinTarget ? `${formatDate(joinTarget.date)} · ${joinTarget.time} · ${joinTarget.room}` : undefined}
        size={640}
        footer={
          joined ? (
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => {
                setJoined(false);
                setJoinTarget(null);
                push({ tone: "info", title: "Left the session", description: "Attendance would be recorded in production." });
              }}
            >
              <PhoneOff aria-hidden="true" /> Leave room
            </button>
          ) : (
            <>
              <button type="button" className="btn btn-ghost" onClick={() => setJoinTarget(null)}>
                Not now
              </button>
              <button type="button" className="btn btn-primary" onClick={() => setJoined(true)}>
                <Video aria-hidden="true" /> Join as host
              </button>
            </>
          )
        }
      >
        {joined ? (
          <div className="live-room">
            <div className="live-room-stage">
              <span className="live-pill">Host · connected</span>
              <div className="live-room-tile">
                <VideoOff size={22} aria-hidden="true" />
                <span>{joinTarget?.title}</span>
                <span style={{ fontSize: 9, opacity: 0.6 }}>Simulated room · no media is transmitted</span>
              </div>
              <div style={{ display: "flex", gap: 14, fontSize: 10, color: "rgba(244,245,251,.55)" }}>
                <span>{joinTarget?.attendees ?? 0} attendees</span>
                <span>Recording on</span>
                <span>Chat open</span>
              </div>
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
        ) : joinTarget ? (
          <div className="stack">
            <div className="summary-strip" style={{ gridTemplateColumns: "1fr 1fr 1fr" }}>
              <div>
                <span>Attending</span>
                <strong>{joinTarget.attendees}</strong>
              </div>
              <div>
                <span>Capacity</span>
                <strong>{joinTarget.capacity}</strong>
              </div>
              <div>
                <span>Length</span>
                <strong>{joinTarget.duration}</strong>
              </div>
            </div>
            <div className="inline-alert" data-tone="info">
              <Video aria-hidden="true" />
              <span>
                You will join as host with recording on. The room is a front-end simulation; no camera or
                microphone access is requested.
              </span>
            </div>
          </div>
        ) : null}
      </Modal>
    </>
  );
}
