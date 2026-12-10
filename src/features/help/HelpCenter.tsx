"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Building2,
  CreditCard,
  FileText,
  LifeBuoy,
  Presentation,
  Rocket,
  Search,
} from "lucide-react";
import { EmptyState } from "@/components/ui/Feedback";

const topics = [
  { id: "start", title: "Getting started", desc: "Accounts, navigation, and your first course.", count: 4, icon: Rocket },
  { id: "courses", title: "Courses & progress", desc: "Lessons, notes, bookmarks, and tracking.", count: 12, icon: BookOpen },
  { id: "certificates", title: "Certificates", desc: "Earning, downloading, and verifying.", count: 5, icon: Award },
  { id: "billing", title: "Plans & billing", desc: "Subscriptions, invoices, and refunds.", count: 9, icon: CreditCard },
  { id: "instructor", title: "Instructor studio", desc: "Creating, publishing, grading, payouts.", count: 8, icon: Presentation },
  { id: "institutions", title: "Institutions", desc: "Seats, admin console, and reporting.", count: 7, icon: Building2 },
];

const articles = [
  { title: "How enrollment and course access work", topic: "start" },
  { title: "Resetting a forgotten password", topic: "start" },
  { title: "Managing notification preferences", topic: "start" },
  { title: "Using the course player and its resources", topic: "courses" },
  { title: "Understanding quiz attempt limits", topic: "courses" },
  { title: "Downloading and printing your certificate", topic: "certificates" },
  { title: "Refund policy for course purchases", topic: "billing" },
  { title: "Becoming an instructor on EDUVANCE", topic: "instructor" },
  { title: "Inviting learners to an institution workspace", topic: "institutions" },
  { title: "Exporting enrollment reports as CSV", topic: "institutions" },
];

export function HelpCenter() {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter(
      (article) =>
        (!topic || article.topic === topic) &&
        (!q || article.title.toLowerCase().includes(q)),
    );
  }, [query, topic]);

  const activeTopic = topics.find((item) => item.id === topic);

  return (
    <>
      <div className="help-search">
        <div className="input-wrap">
          <Search aria-hidden="true" />
          <input
            className="input"
            type="search"
            placeholder="Search help articles…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Search help articles"
          />
        </div>
        {query || topic ? (
          <p className="hint" style={{ marginTop: 8 }}>
            {filtered.length} article{filtered.length === 1 ? "" : "s"}
            {query ? ` matching “${query}”` : ""}
            {activeTopic ? ` in ${activeTopic.title}` : ""}
            {topic ? (
              <>
                {" "}
                ·{" "}
                <button type="button" onClick={() => setTopic(null)} style={{ color: "var(--primary)", fontSize: 11 }}>
                  clear topic
                </button>
              </>
            ) : null}
          </p>
        ) : null}
      </div>

      <div className="help-grid">
        {topics.map((item) => {
          const Icon = item.icon;
          const active = topic === item.id;
          return (
            <button
              type="button"
              key={item.id}
              className="help-topic"
              aria-pressed={active}
              onClick={() => setTopic(active ? null : item.id)}
              style={active ? { borderColor: "var(--primary)", background: "var(--primary-softer)" } : undefined}
            >
              <span className="glyph" aria-hidden="true">
                <Icon size={15} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <span className="count">{item.count} articles</span>
            </button>
          );
        })}
      </div>

      <div className="help-columns" id="articles">
        <div>
          <div className="section-head">
            <h2 className="section-title">
              <span className="idx">A–Z</span> Popular articles
            </h2>
            <span style={{ fontSize: 11, color: "var(--ink-3)" }}>{filtered.length} shown</span>
          </div>
          {filtered.length ? (
            <div className="help-list">
              {filtered.map((article, index) => (
                <Link className="help-article-row" href="/faq" key={article.title}>
                  <span className="idx">{String(index + 1).padStart(2, "0")}</span>
                  {article.title}
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              ))}
            </div>
          ) : (
            <div className="card">
              <EmptyState
                icon={<Search />}
                title="No articles found"
                description="Try a shorter phrase, or clear the topic. A human is also available."
                action={
                  <button type="button" className="btn btn-secondary" onClick={() => { setQuery(""); setTopic(null); }}>
                    Clear search
                  </button>
                }
              />
            </div>
          )}
        </div>

        <aside className="contact-card">
          <span className="margin-mark">
            <span className="square" /> Human backup
          </span>
          <h3 style={{ marginTop: 12, fontSize: "var(--text-md)" }}>Still stuck?</h3>
          <p style={{ fontSize: 12, color: "var(--ink-2)", lineHeight: 1.6, marginTop: 4 }}>
            Send the context and a screenshot if you have one. We answer within one business day.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 14 }}>
            <Link className="btn btn-primary btn-sm btn-block" href="/contact">
              <LifeBuoy aria-hidden="true" /> Contact support
            </Link>
            <Link className="btn btn-secondary btn-sm btn-block" href="/faq">
              <FileText aria-hidden="true" /> Read the FAQ
            </Link>
          </div>
          <div style={{ borderTop: "1px solid var(--border)", marginTop: 16, paddingTop: 12, fontSize: 10, color: "var(--ink-3)" }}>
            Average first response · 6 hours
          </div>
        </aside>
      </div>
    </>
  );
}
