"use client";

import { useState } from "react";
import { Eye, Megaphone, Send, Trash2 } from "lucide-react";
import { studioAnnouncements, type StudioAnnouncement } from "@/data/instructor-studio";
import { useToastStore } from "@/store/useToastStore";
import { formatDate } from "@/lib/utils";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Modal } from "@/components/ui/Overlays";
import { EmptyState } from "@/components/ui/Feedback";

export default function InstructorAnnouncementsPage() {
  const push = useToastStore((state) => state.push);
  const [rows, setRows] = useState<StudioAnnouncement[]>(studioAnnouncements);
  const [course, setCourse] = useState("Design Systems That Scale");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [audience, setAudience] = useState("All enrolled");
  const [schedule, setSchedule] = useState("");
  const [preview, setPreview] = useState<StudioAnnouncement | null>(null);

  const send = () => {
    if (title.trim().length < 4 || body.trim().length < 12) {
      push({ tone: "warning", title: "A little more detail", description: "Title and a real message, please." });
      return;
    }
    const scheduled = Boolean(schedule);
    setRows((current) => [
      {
        id: `ann-${Date.now()}`,
        course,
        title: title.trim(),
        body: body.trim(),
        sent: scheduled ? `${formatDate(schedule)} · 09:00` : "Just now",
        audience,
        status: scheduled ? "scheduled" : "sent",
      },
      ...current,
    ]);
    setTitle("");
    setBody("");
    setSchedule("");
    push({
      tone: "success",
      title: scheduled ? "Announcement scheduled" : "Announcement sent · demo",
      description: scheduled ? "It will appear in the list as scheduled." : "No email was sent in this demo.",
    });
  };

  return (
    <>
      <PageHeader
        title="Announcements"
        description="One message to everyone enrolled, or to a single cohort. Sent announcements stay in the record."
      />

      <div className="dash-split" style={{ alignItems: "start" }}>
        <div className="stack">
          <section className="card">
            <div className="card-header">
              <div>
                <h2 className="card-title">Compose</h2>
                <p className="card-subtitle">Keep it short, specific, and actionable.</p>
              </div>
              <Megaphone size={16} style={{ color: "var(--ink-3)" }} aria-hidden="true" />
            </div>
            <div className="card-body stack">
              <div className="field-row">
                <div className="field">
                  <label className="label" htmlFor="ann-course">Course</label>
                  <select id="ann-course" className="select" value={course} onChange={(event) => setCourse(event.target.value)}>
                    <option>Design Systems That Scale</option>
                    <option>Editorial Interfaces (draft)</option>
                    <option>All studio courses</option>
                  </select>
                </div>
                <div className="field">
                  <label className="label" htmlFor="ann-audience">Audience</label>
                  <select id="ann-audience" className="select" value={audience} onChange={(event) => setAudience(event.target.value)}>
                    <option>All enrolled</option>
                    <option>Active this week</option>
                    <option>Completed the course</option>
                    <option>Institution cohort</option>
                  </select>
                </div>
              </div>
              <div className="field">
                <label className="label" htmlFor="ann-title">Title</label>
                <input id="ann-title" className="input" placeholder="e.g. Live critique moved to Thursday" value={title} onChange={(event) => setTitle(event.target.value)} maxLength={90} />
              </div>
              <div className="field">
                <label className="label" htmlFor="ann-body">Message</label>
                <textarea id="ann-body" className="textarea" placeholder="What changed, what students should do, and by when." value={body} onChange={(event) => setBody(event.target.value)} style={{ minHeight: 110 }} />
                <p className="hint">{body.length} characters · markdown is not rendered in this demo.</p>
              </div>
              <div className="field">
                <label className="label" htmlFor="ann-schedule">Schedule <span className="optional">(optional)</span></label>
                <input id="ann-schedule" className="input" type="date" value={schedule} onChange={(event) => setSchedule(event.target.value)} />
              </div>
              <div className="row-between">
                <p className="hint" style={{ maxWidth: "38ch" }}>
                  Sending is simulated. Nothing is emailed from this demo.
                </p>
                <div style={{ display: "flex", gap: 8 }}>
                  <button type="button" className="btn btn-secondary" onClick={() => { setTitle(""); setBody(""); setSchedule(""); }}>
                    Clear
                  </button>
                  <button type="button" className="btn btn-primary" onClick={send}>
                    <Send aria-hidden="true" /> {schedule ? "Schedule" : "Send announcement"}
                  </button>
                </div>
              </div>
            </div>
          </section>

          <section className="card">
            <div className="card-header">
              <h2 className="card-title">Sent & scheduled</h2>
              <span className="badge badge-neutral">{rows.length}</span>
            </div>
            <div className="card-body">
              {rows.length ? (
                rows.map((announcement) => (
                  <div className="list-row" key={announcement.id}>
                    <span className="feed-glyph" data-tone={announcement.status === "sent" ? "accent" : "warning"}>
                      <Megaphone aria-hidden="true" />
                    </span>
                    <div className="grow">
                      <div className="row-title">{announcement.title}</div>
                      <div className="row-sub">
                        {announcement.course} · {announcement.audience} · {announcement.sent}
                      </div>
                    </div>
                    <StatusBadge status={announcement.status === "sent" ? "published" : "pending"} label={announcement.status === "sent" ? "Sent" : "Scheduled"} />
                    <button type="button" className="btn-icon btn-icon-sm" onClick={() => setPreview(announcement)} aria-label={`Preview ${announcement.title}`}>
                      <Eye aria-hidden="true" />
                    </button>
                    <button type="button" className="btn-icon btn-icon-sm" onClick={() => { setRows((current) => current.filter((item) => item.id !== announcement.id)); push({ tone: "info", title: "Announcement removed" }); }} aria-label={`Delete ${announcement.title}`}>
                      <Trash2 aria-hidden="true" />
                    </button>
                  </div>
                ))
              ) : (
                <EmptyState icon={<Megaphone />} title="Nothing sent yet" description="Your first announcement will appear here once you send it." />
              )}
            </div>
          </section>
        </div>

        <div className="stack">
          <section className="card">
            <div className="card-header">
              <h2 className="card-title">How students see it</h2>
            </div>
            <div className="card-body">
              <div className="panel">
                <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 6 }}>
                  <span className="feed-glyph" data-tone="accent" style={{ width: 24, height: 24 }}>
                    <Megaphone size={11} aria-hidden="true" />
                  </span>
                  <strong style={{ fontSize: 12 }}>{title || "Announcement title"}</strong>
                </div>
                <p style={{ fontSize: 11, color: "var(--ink-2)", lineHeight: 1.55 }}>
                  {body || "Your message appears here. Students see it in the course page and, in production, by email."}
                </p>
                <p style={{ fontSize: 10, color: "var(--ink-3)", marginTop: 6 }}>{course} · {audience}</p>
              </div>
            </div>
          </section>

          <section className="card">
            <div className="card-header">
              <h2 className="card-title">Guidance</h2>
            </div>
            <div className="card-body" style={{ fontSize: 11, color: "var(--ink-2)", lineHeight: 1.65 }}>
              <p>· Lead with what changed, not with the schedule.</p>
              <p style={{ marginTop: 6 }}>· One announcement, one action. If there are two asks, send two messages.</p>
              <p style={{ marginTop: 6 }}>· Scheduling is best for reminders. Urgent changes should go now.</p>
              <p style={{ marginTop: 6 }}>· Replies to the announcement land in your messages in production.</p>
            </div>
          </section>
        </div>
      </div>

      <Modal
        open={Boolean(preview)}
        onClose={() => setPreview(null)}
        title={preview?.title ?? "Announcement"}
        description={preview ? `${preview.course} · ${preview.audience} · ${preview.sent}` : undefined}
        footer={
          <button type="button" className="btn btn-secondary" onClick={() => setPreview(null)}>
            Close
          </button>
        }
      >
        {preview ? (
          <div className="panel">
            <p style={{ fontSize: 13, color: "var(--ink-2)", lineHeight: 1.65 }}>{preview.body}</p>
          </div>
        ) : null}
      </Modal>
    </>
  );
}
