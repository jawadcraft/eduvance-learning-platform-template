"use client";

import { useMemo, useState } from "react";
import { Download, MessageSquare, Star } from "lucide-react";
import { studioReviews, type StudioReview } from "@/data/instructor-studio";
import { useToastStore } from "@/store/useToastStore";
import { downloadCsv, formatDate } from "@/lib/utils";
import { PageHeader } from "@/components/ui/PageHeader";
import { Tabs } from "@/components/ui/Tabs";
import { Avatar } from "@/components/ui/Avatar";
import { Stars } from "@/components/ui/Stars";
import { EmptyState } from "@/components/ui/Feedback";

export default function InstructorReviewsPage() {
  const push = useToastStore((state) => state.push);
  const [rows, setRows] = useState<StudioReview[]>(studioReviews);
  const [tab, setTab] = useState("all");
  const [rating, setRating] = useState("all");
  const [replyingId, setReplyingId] = useState<string | null>(null);
  const [replyDraft, setReplyDraft] = useState("");

  const average = rows.length ? rows.reduce((total, review) => total + review.rating, 0) / rows.length : 0;
  const distribution = [5, 4, 3, 2, 1].map((stars) => ({
    stars,
    count: rows.filter((review) => Math.round(review.rating) === stars).length,
  }));

  const visible = useMemo(
    () =>
      rows.filter((review) => {
        const matchesTab = tab === "all" || (tab === "replied" && review.reply) || (tab === "unreplied" && !review.reply);
        const matchesRating = rating === "all" || Math.round(review.rating) === Number(rating);
        return matchesTab && matchesRating;
      }),
    [rows, tab, rating],
  );

  const saveReply = (id: string) => {
    if (!replyDraft.trim()) {
      push({ tone: "warning", title: "Write a reply first" });
      return;
    }
    setRows((current) => current.map((review) => (review.id === id ? { ...review, reply: replyDraft.trim() } : review)));
    setReplyingId(null);
    setReplyDraft("");
    push({ tone: "success", title: "Reply published", description: "The student is notified by email in production." });
  };

  return (
    <>
      <PageHeader
        title="Reviews"
        description="What learners say, and a place to answer it. Replies appear under the review on the course page."
        actions={
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() =>
              downloadCsv(
                "eduvance-reviews.csv",
                rows.map((review) => ({ course: review.course, author: review.author, rating: review.rating, date: review.date, body: review.body, reply: review.reply ?? "" })),
              )
            }
          >
            <Download aria-hidden="true" /> Export CSV
          </button>
        }
      />

      <div className="grid grid-12" style={{ marginBottom: 18 }}>
        <div className="card" style={{ gridColumn: "span 4" }}>
          <div className="card-body">
            <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
              <span style={{ fontFamily: "var(--font-display)", fontSize: 38, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1 }}>
                {average.toFixed(1)}
              </span>
              <Stars rating={average} />
            </div>
            <p style={{ fontSize: 11, color: "var(--ink-3)", marginTop: 4 }}>{rows.length} written reviews · all courses</p>
            <div className="rating-bars" style={{ marginTop: 12 }}>
              {distribution.map((entry) => (
                <div className="rating-bar-row" key={entry.stars}>
                  <span>{entry.stars}★</span>
                  <div className="progress">
                    <div className="progress-bar" style={{ width: `${rows.length ? (entry.count / rows.length) * 100 : 0}%` }} />
                  </div>
                  <span>{entry.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="card" style={{ gridColumn: "span 8" }}>
          <div className="card-body" style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
            {[
              { label: "Unreplied", value: rows.filter((review) => !review.reply).length, note: "Worth a sentence each" },
              { label: "Replied", value: rows.filter((review) => review.reply).length, note: "Visible on the course page" },
              { label: "5-star share", value: `${Math.round((rows.filter((review) => review.rating === 5).length / Math.max(1, rows.length)) * 100)}%`, note: "Of written reviews" },
            ].map((metric) => (
              <div key={metric.label} style={{ flex: 1, minWidth: 120 }}>
                <p style={{ fontSize: 9, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--ink-3)", fontWeight: 600 }}>{metric.label}</p>
                <p style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 700, letterSpacing: "-0.03em", marginTop: 3 }}>{metric.value}</p>
                <p style={{ fontSize: 10, color: "var(--ink-3)" }}>{metric.note}</p>
              </div>
            ))}
            <div style={{ flex: 1, minWidth: 150, display: "flex", alignItems: "center", justifyContent: "flex-end" }}>
              <select className="select" style={{ maxWidth: 150 }} value={rating} onChange={(event) => setRating(event.target.value)} aria-label="Filter by rating">
                <option value="all">All ratings</option>
                {[5, 4, 3, 2, 1].map((value) => (
                  <option key={value} value={value}>{value} stars</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      <Tabs
        ariaLabel="Review state"
        value={tab}
        onChange={setTab}
        items={[
          { value: "all", label: "All reviews", count: rows.length },
          { value: "unreplied", label: "Needs reply", count: rows.filter((review) => !review.reply).length },
          { value: "replied", label: "Replied", count: rows.filter((review) => review.reply).length },
        ]}
      />

      <div className="stack-sm" style={{ paddingTop: 16 }}>
        {visible.length ? (
          visible.map((review) => (
            <article className="card" key={review.id}>
              <div className="card-body">
                <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                  <Avatar initials={review.initials} accent={review.accent} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                      <strong style={{ fontSize: 12 }}>{review.author}</strong>
                      <Stars rating={review.rating} />
                      <span style={{ fontSize: 10, color: "var(--ink-3)" }}>{formatDate(review.date)}</span>
                      <span className="badge badge-neutral" style={{ marginLeft: "auto" }}>{review.course}</span>
                    </div>
                    <p style={{ fontSize: 13, color: "var(--ink-2)", marginTop: 6, lineHeight: 1.6 }}>{review.body}</p>

                    {review.reply ? (
                      <div className="panel" style={{ marginTop: 10, borderLeft: "2px solid var(--accent)", borderRadius: "0 8px 8px 0" }}>
                        <p style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--ink-3)", fontWeight: 600 }}>
                          Your reply
                        </p>
                        <p style={{ fontSize: 12, color: "var(--ink-2)", marginTop: 3, lineHeight: 1.55 }}>{review.reply}</p>
                      </div>
                    ) : replyingId === review.id ? (
                      <div style={{ marginTop: 10 }}>
                        <textarea
                          className="textarea"
                          style={{ minHeight: 74 }}
                          placeholder="A short, specific reply is better than a long, generic one…"
                          value={replyDraft}
                          onChange={(event) => setReplyDraft(event.target.value)}
                          aria-label="Reply to review"
                        />
                        <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
                          <button type="button" className="btn btn-primary btn-sm" onClick={() => saveReply(review.id)}>
                            Publish reply
                          </button>
                          <button type="button" className="btn btn-ghost btn-sm" onClick={() => { setReplyingId(null); setReplyDraft(""); }}>
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        type="button"
                        className="section-link"
                        style={{ marginTop: 8 }}
                        onClick={() => {
                          setReplyingId(review.id);
                          setReplyDraft("");
                        }}
                      >
                        <MessageSquare size={12} aria-hidden="true" /> Reply
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))
        ) : (
          <div className="card">
            <EmptyState
              icon={<Star />}
              title="No reviews in this view"
              description="Change the filter, or wait for students to finish the course. They usually write after the final project."
            />
          </div>
        )}
      </div>
    </>
  );
}
