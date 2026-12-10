"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { BookOpen, Check, Eye, Flag, Search, ShieldCheck, Star, X } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Tabs } from "@/components/ui/Tabs";
import { Avatar } from "@/components/ui/Avatar";
import { Stars } from "@/components/ui/Stars";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { EmptyState } from "@/components/ui/Feedback";
import { Drawer } from "@/components/ui/Overlays";
import { formatDate, pct } from "@/lib/utils";
import { useToastStore } from "@/store/useToastStore";
import { courseById } from "@/data/courses";
import { initialReviewQueue, type ReviewModerationStatus, type ReviewQueueItem } from "@/features/admin/data";

type ReviewTab = ReviewModerationStatus;

export default function AdminReviewsPage() {
  const push = useToastStore((state) => state.push);
  const [queue, setQueue] = useState<ReviewQueueItem[]>(() => initialReviewQueue.map((item) => ({ ...item })));
  const [tab, setTab] = useState<ReviewTab>("pending");
  const [query, setQuery] = useState("");
  const [rating, setRating] = useState("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [replyDraft, setReplyDraft] = useState("");

  const counts = useMemo(
    () => ({
      pending: queue.filter((item) => item.moderation === "pending").length,
      flagged: queue.filter((item) => item.moderation === "flagged").length,
      approved: queue.filter((item) => item.moderation === "approved").length,
      rejected: queue.filter((item) => item.moderation === "rejected").length,
    }),
    [queue],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return queue
      .filter((item) => item.moderation === tab)
      .filter((item) => rating === "all" || (rating === "low" ? item.rating <= 3 : item.rating === Number(rating)))
      .filter((item) => {
        if (!q) return true;
        const course = courseById(item.courseId);
        return [item.author, item.body, course?.title ?? ""].some((value) => value.toLowerCase().includes(q));
      });
  }, [queue, tab, query, rating]);

  const selected = queue.find((item) => item.id === selectedId) ?? null;
  const selectedCourse = selected ? courseById(selected.courseId) : undefined;
  const flagged = queue.filter((item) => item.moderation === "flagged");

  const setModeration = (item: ReviewQueueItem, moderation: ReviewModerationStatus) => {
    setQueue((prev) => prev.map((entry) => (entry.id === item.id ? { ...entry, moderation } : entry)));
    const course = courseById(item.courseId);
    const copy: Record<ReviewModerationStatus, { title: string; tone: "success" | "warning" | "info" | "danger" }> = {
      approved: { title: "Review approved", tone: "success" },
      rejected: { title: "Review rejected", tone: "warning" },
      flagged: { title: "Review flagged", tone: "danger" },
      pending: { title: "Review back in queue", tone: "info" },
    };
    push({
      title: copy[moderation].title,
      description: `${item.author} · ${course?.title ?? "Course"}`,
      tone: copy[moderation].tone,
    });
  };

  const toggleFlag = (item: ReviewQueueItem) => {
    setModeration(item, item.moderation === "flagged" ? "pending" : "flagged");
  };

  const openDetail = (item: ReviewQueueItem) => {
    setSelectedId(item.id);
    setReplyDraft(item.reply ?? "");
  };

  const postReply = () => {
    if (!selected || replyDraft.trim().length < 4) {
      push({ title: "Reply is too short", description: "Write at least a sentence before posting.", tone: "warning" });
      return;
    }
    const body = replyDraft.trim();
    setQueue((prev) => prev.map((entry) => (entry.id === selected.id ? { ...entry, reply: body } : entry)));
    setReplyDraft("");
    push({ title: "Reply posted", description: `Visible on ${selectedCourse?.title ?? "the course"} review.`, tone: "success" });
  };

  return (
    <>
      <PageHeader
        title="Reviews"
        description={`${counts.pending} waiting · ${counts.flagged} flagged · ${counts.approved} approved. Reviews shape what students trust before they buy.`}
        actions={
          <Link className="btn btn-secondary" href="/admin/courses">
            <BookOpen aria-hidden="true" /> Course catalogue
          </Link>
        }
      />

      <div style={{ marginBottom: "var(--space-4)" }}>
        <Tabs
          ariaLabel="Review moderation status"
          value={tab}
          onChange={(value) => setTab(value as ReviewTab)}
          items={[
            { value: "pending", label: "Pending", count: counts.pending },
            { value: "flagged", label: "Flagged", count: counts.flagged },
            { value: "approved", label: "Approved", count: counts.approved },
            { value: "rejected", label: "Rejected", count: counts.rejected },
          ]}
        />
      </div>

      <div className="split-main-aside">
        <div className="card">
          <div className="table-toolbar" style={{ borderBottom: "1px solid var(--border)", background: "transparent" }}>
            <div className="group">
              <div className="input-wrap search">
                <Search aria-hidden="true" />
                <input
                  className="input"
                  type="search"
                  placeholder="Search author, course, text…"
                  aria-label="Search reviews"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
              </div>
              <select className="select" aria-label="Filter by rating" value={rating} onChange={(event) => setRating(event.target.value)}>
                <option value="all">Any rating</option>
                <option value="5">5 stars</option>
                <option value="4">4 stars</option>
                <option value="3">3 stars</option>
                <option value="low">3 or fewer</option>
              </select>
              {query || rating !== "all" ? (
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => {
                    setQuery("");
                    setRating("all");
                  }}
                >
                  Reset
                </button>
              ) : null}
            </div>
            <span className="admin-meta">{filtered.length} in view</span>
          </div>

          <div className="card-body">
            {filtered.length ? (
              <div className="review-queue">
                {filtered.map((item) => {
                  const course = courseById(item.courseId);
                  return (
                    <article className="review-item" key={item.id}>
                      <div className="review-head">
                        <Avatar name={item.author} initials={item.initials} size="sm" />
                        <strong>{item.author}</strong>
                        <Stars rating={item.rating} />
                        <span className="admin-meta">{formatDate(item.date)}</span>
                        <StatusBadge
                          status={item.moderation}
                          tone={item.moderation === "flagged" ? "danger" : undefined}
                        />
                        {item.reports ? <span className="badge badge-danger">{item.reports} reports</span> : null}
                        <span className="review-course">
                          <BookOpen aria-hidden="true" /> {course?.title ?? "Course"}
                        </span>
                      </div>
                      <p className="review-body">{item.body}</p>
                      <div className="review-actions">
                        <button type="button" className="btn btn-sm btn-ghost" onClick={() => openDetail(item)}>
                          <Eye aria-hidden="true" /> Open detail
                        </button>
                        {item.moderation !== "approved" ? (
                          <button type="button" className="btn btn-sm btn-soft" onClick={() => setModeration(item, "approved")}>
                            <Check aria-hidden="true" /> Approve
                          </button>
                        ) : null}
                        {item.moderation !== "rejected" ? (
                          <button type="button" className="btn btn-sm btn-danger-soft" onClick={() => setModeration(item, "rejected")}>
                            <X aria-hidden="true" /> Reject
                          </button>
                        ) : null}
                        <button type="button" className="btn btn-sm btn-secondary" onClick={() => toggleFlag(item)}>
                          <Flag aria-hidden="true" /> {item.moderation === "flagged" ? "Unflag" : "Flag"}
                        </button>
                        <span className="admin-meta" style={{ marginLeft: "auto" }}>
                          {item.helpful} found helpful
                        </span>
                      </div>
                      {item.reply ? (
                        <p className="review-reply">
                          <strong>Instructor reply:</strong> {item.reply}
                        </p>
                      ) : null}
                    </article>
                  );
                })}
              </div>
            ) : (
              <EmptyState
                icon={tab === "pending" ? <Check aria-hidden="true" /> : <Star aria-hidden="true" />}
                title={tab === "pending" ? "Queue is clear" : "No reviews here"}
                description={
                  tab === "pending"
                    ? "Every pending review has a decision. Flagged and approved reviews stay available in their tabs."
                    : "Nothing matches this tab and filter combination yet."
                }
                action={
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => setTab("flagged")}>
                    Look at flagged reviews
                  </button>
                }
              />
            )}
          </div>
        </div>

        <div className="admin-stack">
          <div className="card">
            <div className="card-header">
              <div>
                <h2 className="card-title">Moderation guidelines</h2>
                <p className="card-subtitle">Keep the catalogue useful</p>
              </div>
              <ShieldCheck size={16} aria-hidden="true" style={{ color: "var(--ink-3)" }} />
            </div>
            <div className="card-body">
              <ul className="admin-list">
                <li>Approve specific, experience-based feedback, even when it is critical.</li>
                <li>Reject reviews that attack a person rather than the course.</li>
                <li>Flag anything that looks promotional, off-topic, or copied.</li>
                <li>Do not edit a review. Reject with a reason and let the author revise.</li>
                <li>When in doubt, ask the instructor for context before rejecting.</li>
              </ul>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <div>
                <h2 className="card-title">Queue health</h2>
                <p className="card-subtitle">Across all reviews</p>
              </div>
            </div>
            <div className="card-body">
              <dl className="kv-list">
                <div className="kv-row">
                  <dt>Approved share</dt>
                  <dd>{pct(counts.approved, queue.length)}%</dd>
                </div>
                <div className="kv-row">
                  <dt>Flagged share</dt>
                  <dd>{pct(counts.flagged, queue.length)}%</dd>
                </div>
                <div className="kv-row">
                  <dt>Median review age</dt>
                  <dd>1.4 days</dd>
                </div>
                <div className="kv-row">
                  <dt>Auto-filtered this week</dt>
                  <dd>9</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <div>
                <h2 className="card-title">Reported reviews</h2>
                <p className="card-subtitle">Why people flagged these</p>
              </div>
            </div>
            <div className="card-body" style={{ paddingTop: "var(--space-2)" }}>
              {flagged.length ? (
                flagged.map((item) => (
                  <div className="list-row" key={item.id}>
                    <span className="grow">
                      <span className="row-title">{item.reportReason ?? "Reported by a learner"}</span>
                      <span className="row-sub">
                        {courseById(item.courseId)?.title ?? "Course"} · {item.reports} report{item.reports === 1 ? "" : "s"}
                      </span>
                    </span>
                    <button type="button" className="btn btn-ghost btn-sm" onClick={() => openDetail(item)}>
                      Open
                    </button>
                  </div>
                ))
              ) : (
                <p className="admin-meta">No flagged reviews right now.</p>
              )}
            </div>
          </div>
        </div>
      </div>

      <Drawer
        open={Boolean(selected)}
        onClose={() => setSelectedId(null)}
        title="Review detail"
        footer={
          selected ? (
            <>
              {selected.moderation !== "rejected" ? (
                <button type="button" className="btn btn-danger-soft" onClick={() => setModeration(selected, "rejected")}>
                  Reject
                </button>
              ) : null}
              {selected.moderation !== "approved" ? (
                <button type="button" className="btn btn-primary" onClick={() => setModeration(selected, "approved")}>
                  Approve
                </button>
              ) : null}
            </>
          ) : null
        }
      >
        {selected ? (
          <>
            <div className="drawer-profile">
              <Avatar name={selected.author} initials={selected.initials} size="lg" />
              <div className="who">
                <strong>{selected.author}</strong>
                <span>{formatDate(selected.date)}</span>
                <div className="badge-row" style={{ marginTop: 6 }}>
                  <StatusBadge status={selected.moderation} tone={selected.moderation === "flagged" ? "danger" : undefined} />
                  <span className="badge badge-neutral">{selected.rating}/5 rating</span>
                </div>
              </div>
            </div>

            <div className="panel">
              <p className="admin-meta">Course</p>
              <p style={{ fontSize: "var(--text-sm)", fontWeight: 600, color: "var(--ink)", marginTop: 2 }}>
                {selectedCourse?.title ?? "Course"}
              </p>
              {selectedCourse ? (
                <Link className="section-link" href={`/courses/${selectedCourse.slug}`} style={{ marginTop: 6, display: "inline-flex" }}>
                  View public course page
                </Link>
              ) : null}
            </div>

            <div className="drawer-section">
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                <Stars rating={selected.rating} />
                <span className="admin-meta">{selected.helpful} found helpful</span>
              </div>
              <p style={{ fontSize: "var(--text-sm)", color: "var(--ink-2)", lineHeight: 1.65 }}>{selected.body}</p>
            </div>

            <dl className="kv-list">
              <div className="kv-row">
                <dt>Review ID</dt>
                <dd className="mono">{selected.id}</dd>
              </div>
              <div className="kv-row">
                <dt>Course ID</dt>
                <dd className="mono">{selected.courseId}</dd>
              </div>
              <div className="kv-row">
                <dt>Reports</dt>
                <dd>{selected.reports}</dd>
              </div>
              {selected.reportReason ? (
                <div className="kv-row">
                  <dt>Report reason</dt>
                  <dd>{selected.reportReason}</dd>
                </div>
              ) : null}
            </dl>

            <div className="drawer-section">
              <p className="drawer-section-title">Instructor reply</p>
              {selected.reply ? (
                <p className="review-reply" style={{ marginBottom: "var(--space-3)" }}>
                  {selected.reply}
                </p>
              ) : (
                <p className="admin-meta" style={{ marginBottom: "var(--space-3)" }}>
                  No reply yet.
                </p>
              )}
              <label className="label" htmlFor="review-reply">
                Reply on behalf of the course team
              </label>
              <textarea
                id="review-reply"
                className="textarea"
                style={{ marginTop: 6, minHeight: 90 }}
                value={replyDraft}
                onChange={(event) => setReplyDraft(event.target.value)}
                placeholder="Thank them, clarify, or invite them to update the review…"
              />
              <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 8 }}>
                <button type="button" className="btn btn-secondary btn-sm" onClick={postReply}>
                  Post reply
                </button>
              </div>
            </div>

            <div className="drawer-section">
              <p className="drawer-section-title">Author history</p>
              <div className="timeline">
                <div className="timeline-item is-current">
                  <strong>This review</strong>
                  <span>
                    {selected.rating}/5 · {selected.helpful} helpful votes
                  </span>
                </div>
                <div className="timeline-item">
                  <strong>12 reviews across the platform</strong>
                  <span>Average 4.3 · member since 2025</span>
                </div>
                <div className="timeline-item">
                  <strong>No prior moderation actions</strong>
                  <span>Clean record</span>
                </div>
              </div>
            </div>
          </>
        ) : null}
      </Drawer>
    </>
  );
}
