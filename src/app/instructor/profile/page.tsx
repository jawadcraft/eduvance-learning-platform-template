"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Award,
  CalendarDays,
  MapPin,
  Pencil,
  Presentation,
  Settings,
  Star,
  Users,
} from "lucide-react";
import { coursesByInstructor } from "@/data/courses";
import { instructorById } from "@/data/instructors";
import { studioReviews } from "@/data/instructor-studio";
import { useToastStore } from "@/store/useToastStore";
import { Avatar } from "@/components/ui/Avatar";
import { Modal } from "@/components/ui/Overlays";
import { Stars } from "@/components/ui/Stars";
import { formatCurrency } from "@/lib/utils";

const me = instructorById("ins-1");

export default function InstructorProfilePage() {
  const push = useToastStore((state) => state.push);
  const [profile, setProfile] = useState({
    name: me.name,
    title: me.title,
    bio: me.longBio,
    location: me.location,
    expertise: [...me.expertise],
    statement: "I teach the decisions behind the artifact. The tool will change; the reasoning should survive it.",
  });
  const [draft, setDraft] = useState(profile);
  const [open, setOpen] = useState(false);
  const [expertiseDraft, setExpertiseDraft] = useState("");

  const taught = coursesByInstructor("ins-1");

  return (
    <>
      <section className="profile-band">
        <Avatar initials="ZS" accent="#235C46" size="xl" />
        <div className="profile-band-main">
          <h1>{profile.name}</h1>
          <p className="headline">{profile.title}</p>
          <div className="meta">
            <span>
              <MapPin aria-hidden="true" /> {profile.location}
            </span>
            <span>
              <CalendarDays aria-hidden="true" /> Teaching since 2021
            </span>
            <span>
              <Presentation aria-hidden="true" /> Instructor · Creator account
            </span>
          </div>
        </div>
        <div className="profile-band-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              setDraft(profile);
              setOpen(true);
            }}
          >
            <Pencil aria-hidden="true" /> Edit profile
          </button>
          <Link className="btn btn-primary" href="/instructor/settings">
            <Settings aria-hidden="true" /> Settings
          </Link>
        </div>
      </section>

      <div className="profile-metrics">
        <div className="profile-metric">
          <span>Students</span>
          <strong>9,660</strong>
          <em>all time</em>
        </div>
        <div className="profile-metric">
          <span>Courses</span>
          <strong>{taught.length + 3}</strong>
          <em>1 published · 2 drafts</em>
        </div>
        <div className="profile-metric">
          <span>Average rating</span>
          <strong>4.8</strong>
          <em>from 1,284 reviews</em>
        </div>
        <div className="profile-metric">
          <span>Lifetime earnings</span>
          <strong>{formatCurrency(48210)}</strong>
          <em>80% share</em>
        </div>
      </div>

      <div className="split-main-aside" style={{ marginTop: "var(--space-4)" }}>
        <div className="stack">
          <section className="card">
            <div className="card-header">
              <h2 className="card-title">About</h2>
              <button type="button" className="section-link" onClick={() => { setDraft(profile); setOpen(true); }}>
                Edit
              </button>
            </div>
            <div className="card-body">
              <p className="profile-about">{profile.bio}</p>
              <div className="panel" style={{ marginTop: 14, borderLeft: "2px solid var(--accent)", borderRadius: "0 8px 8px 0" }}>
                <p style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.07em", color: "var(--ink-3)", fontWeight: 600 }}>
                  Teaching statement
                </p>
                <p style={{ fontFamily: "var(--font-display)", fontSize: 14, marginTop: 4, lineHeight: 1.5, letterSpacing: "-0.01em" }}>
                  “{profile.statement}”
                </p>
              </div>
            </div>
          </section>

          <section className="card">
            <div className="card-header">
              <h2 className="card-title">Courses taught</h2>
              <Link className="section-link" href="/instructor/courses">
                Studio →
              </Link>
            </div>
            <div className="card-body">
              {taught.map((course) => (
                <div className="list-row" key={course.id}>
                  <span className="feed-glyph" data-tone="accent">
                    <Presentation aria-hidden="true" />
                  </span>
                  <div className="grow">
                    <div className="row-title">{course.title}</div>
                    <div className="row-sub">
                      {course.category} · {course.studentCount.toLocaleString("en-US")} students · {course.rating.toFixed(1)} rating
                    </div>
                  </div>
                  <Link className="btn btn-secondary btn-sm" href={`/courses/${course.slug}`}>
                    View
                  </Link>
                </div>
              ))}
              <div className="list-row">
                <span className="feed-glyph" data-tone="warning">
                  <Presentation aria-hidden="true" />
                </span>
                <div className="grow">
                  <div className="row-title">Editorial Interfaces</div>
                  <div className="row-sub">Design · Draft · 6 lessons</div>
                </div>
                <Link className="btn btn-secondary btn-sm" href="/instructor/courses/create">
                  Continue
                </Link>
              </div>
            </div>
          </section>

          <section className="card">
            <div className="card-header">
              <h2 className="card-title">Recent reviews</h2>
              <Link className="section-link" href="/instructor/reviews">
                All →
              </Link>
            </div>
            <div className="card-body">
              {studioReviews.slice(0, 3).map((review) => (
                <div key={review.id} style={{ paddingBottom: 12, marginBottom: 12, borderBottom: "1px solid var(--border-faint)" }}>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <Avatar initials={review.initials} accent={review.accent} size="sm" />
                    <strong style={{ fontSize: 11 }}>{review.author}</strong>
                    <Stars rating={review.rating} />
                  </div>
                  <p style={{ fontSize: 11, color: "var(--ink-2)", marginTop: 4, lineHeight: 1.55 }}>{review.body}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="stack">
          <section className="card">
            <div className="card-header">
              <h2 className="card-title">Expertise</h2>
            </div>
            <div className="card-body">
              <div className="interest-list">
                {profile.expertise.map((item) => (
                  <span className="interest-chip is-active" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </section>

          <section className="card">
            <div className="card-header">
              <h2 className="card-title">Creator record</h2>
            </div>
            <div className="card-body" style={{ fontSize: 12, color: "var(--ink-2)", display: "flex", flexDirection: "column", gap: 10 }}>
              <div className="row-between">
                <span>Revenue share</span>
                <strong style={{ color: "var(--ink)", fontWeight: 500 }}>80%</strong>
              </div>
              <div className="row-between">
                <span>Next payout</span>
                <strong style={{ color: "var(--ink)", fontWeight: 500 }}>Dec 15</strong>
              </div>
              <div className="row-between">
                <span>Payout method</span>
                <strong style={{ color: "var(--ink)", fontWeight: 500 }}>SEB · 8841</strong>
              </div>
              <div className="row-between">
                <span>Support tier</span>
                <span className="badge badge-primary">Creator</span>
              </div>
            </div>
          </section>

          <section className="card">
            <div className="card-header">
              <h2 className="card-title">Recognition</h2>
            </div>
            <div className="card-body">
              <div className="achievements">
                <span className="achievement">
                  <i><Star aria-hidden="true" /></i>
                  Top rated · Design
                </span>
                <span className="achievement">
                  <i><Users aria-hidden="true" /></i>
                  10k learners
                </span>
                <span className="achievement">
                  <i><Award aria-hidden="true" /></i>
                  Faculty since 2021
                </span>
              </div>
            </div>
          </section>
        </div>
      </div>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Edit instructor profile"
        description="This is what students see on your public instructor page."
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setOpen(false)}>
              Cancel
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                if (draft.name.trim().length < 2 || draft.bio.trim().length < 20) {
                  push({ tone: "warning", title: "A little more detail", description: "Name and a bio of at least 20 characters." });
                  return;
                }
                setProfile(draft);
                setOpen(false);
                push({ tone: "success", title: "Profile updated" });
              }}
            >
              Save profile
            </button>
          </>
        }
      >
        <div className="stack">
          <div className="field-row">
            <div className="field">
              <label className="label" htmlFor="ip-name">Name</label>
              <input id="ip-name" className="input" value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} />
            </div>
            <div className="field">
              <label className="label" htmlFor="ip-location">Location</label>
              <input id="ip-location" className="input" value={draft.location} onChange={(event) => setDraft({ ...draft, location: event.target.value })} />
            </div>
          </div>
          <div className="field">
            <label className="label" htmlFor="ip-title">Title</label>
            <input id="ip-title" className="input" value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value })} />
          </div>
          <div className="field">
            <label className="label" htmlFor="ip-bio">Bio</label>
            <textarea id="ip-bio" className="textarea" value={draft.bio} onChange={(event) => setDraft({ ...draft, bio: event.target.value })} />
          </div>
          <div className="field">
            <label className="label" htmlFor="ip-statement">Teaching statement</label>
            <textarea id="ip-statement" className="textarea" style={{ minHeight: 70 }} value={draft.statement} onChange={(event) => setDraft({ ...draft, statement: event.target.value })} />
          </div>
          <div className="field">
            <span className="label">Expertise</span>
            <div className="interest-list" style={{ marginBottom: 8 }}>
              {draft.expertise.map((item) => (
                <button
                  key={item}
                  type="button"
                  className="interest-chip is-active"
                  onClick={() => setDraft({ ...draft, expertise: draft.expertise.filter((entry) => entry !== item) })}
                  aria-label={`Remove ${item}`}
                >
                  {item} ×
                </button>
              ))}
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              <input className="input" placeholder="Add expertise…" value={expertiseDraft} onChange={(event) => setExpertiseDraft(event.target.value)} />
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  if (!expertiseDraft.trim()) return;
                  setDraft({ ...draft, expertise: [...draft.expertise, expertiseDraft.trim()] });
                  setExpertiseDraft("");
                }}
              >
                Add
              </button>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
}
