"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Award,
  BookOpen,
  CalendarDays,
  Flame,
  GraduationCap,
  MapPin,
  Pencil,
  Settings,
  Star,
  Trophy,
} from "lucide-react";
import { certificates } from "@/data/academic";
import { useAppStore } from "@/store/useAppStore";
import { useToastStore } from "@/store/useToastStore";
import { Avatar } from "@/components/ui/Avatar";
import { Modal } from "@/components/ui/Overlays";

const activity = [
  { title: "Completed “Annotation is the analysis”", context: "Data Storytelling with Python", time: "2 hours ago", tone: "success" },
  { title: "Scored 88% on the design systems checkpoint", context: "Design Systems That Scale", time: "Yesterday", tone: "primary" },
  { title: "Saved a note in “From colors to semantic tokens”", context: "Design Systems That Scale", time: "2 days ago", tone: "warning" },
  { title: "Earned a certificate in Brand Voice & Editorial Strategy", context: "Certificate · Merit", time: "4 days ago", tone: "accent" },
];

const achievements = [
  { label: "12-day streak", icon: Flame },
  { label: "First certificate", icon: Award },
  { label: "Quiz ace", icon: Trophy },
  { label: "Fast starter", icon: Star },
];

const allInterests = ["Design systems", "Data visualization", "Learning science", "Behavioral economics", "Writing", "Linear algebra", "AI products", "Spanish"];

export default function StudentProfilePage() {
  const completedIds = useAppStore((state) => state.completedLessonIds);
  const push = useToastStore((state) => state.push);
  const [profile, setProfile] = useState({
    name: "Ayesha Khan",
    headline: "Product designer · learning in public",
    bio: "Product designer working on tools for people who make things. Currently learning in public: design systems, data storytelling, and the occasional eigenvalue.",
    location: "Lahore, Pakistan",
    website: "amelia.design",
    interests: ["Design systems", "Data visualization", "Learning science"],
  });
  const [editOpen, setEditOpen] = useState(false);
  const [draft, setDraft] = useState(profile);

  const openEditor = () => {
    setDraft(profile);
    setEditOpen(true);
  };

  const save = () => {
    if (draft.name.trim().length < 2) {
      push({ tone: "warning", title: "A name would help", description: "Use at least two characters." });
      return;
    }
    setProfile({ ...draft, name: draft.name.trim(), headline: draft.headline.trim(), bio: draft.bio.trim() });
    setEditOpen(false);
    push({ tone: "success", title: "Profile updated", description: "Changes are saved for this session." });
  };

  return (
    <>
      <section className="profile-band">
        <Avatar name={profile.name} size="xl" accent="#235C46" />
        <div className="profile-band-main">
          <h1>{profile.name}</h1>
          <p className="headline">{profile.headline}</p>
          <div className="meta">
            <span>
              <MapPin aria-hidden="true" /> {profile.location}
            </span>
            <span>
              <CalendarDays aria-hidden="true" /> Joined January 2026
            </span>
            <span>
              <GraduationCap aria-hidden="true" /> Student · Plus plan
            </span>
          </div>
        </div>
        <div className="profile-band-actions">
          <button type="button" className="btn btn-secondary" onClick={openEditor}>
            <Pencil aria-hidden="true" /> Edit profile
          </button>
          <Link className="btn btn-primary" href="/student/settings">
            <Settings aria-hidden="true" /> Settings
          </Link>
        </div>
      </section>

      <div className="profile-metrics">
        <div className="profile-metric">
          <span>Courses</span>
          <strong>8</strong>
          <em>enrolled this term</em>
        </div>
        <div className="profile-metric">
          <span>Certificates</span>
          <strong>{certificates.length}</strong>
          <em>issued</em>
        </div>
        <div className="profile-metric">
          <span>Lessons complete</span>
          <strong>{completedIds.length}</strong>
          <em>across all courses</em>
        </div>
        <div className="profile-metric">
          <span>Current streak</span>
          <strong>12 days</strong>
          <em>best: 21</em>
        </div>
      </div>

      <div className="split-main-aside" style={{ marginTop: "var(--space-4)" }}>
        <div className="stack">
          <section className="card">
            <div className="card-header">
              <h2 className="card-title">About</h2>
              <button type="button" className="section-link" onClick={openEditor}>
                Edit
              </button>
            </div>
            <div className="card-body">
              <p className="profile-about">{profile.bio}</p>
              <p className="profile-about" style={{ color: "var(--ink-3)" }}>
                {profile.website} · Available for study groups on Tuesdays and Thursdays.
              </p>
            </div>
          </section>

          <section className="card">
            <div className="card-header">
              <h2 className="card-title">Learning interests</h2>
              <span style={{ fontSize: 10, color: "var(--ink-3)" }}>{profile.interests.length} selected</span>
            </div>
            <div className="card-body">
              <div className="interest-list">
                {profile.interests.map((interest) => (
                  <span className="interest-chip is-active" key={interest}>
                    {interest}
                  </span>
                ))}
                <button type="button" className="interest-chip" onClick={openEditor}>
                  + Add interest
                </button>
              </div>
            </div>
          </section>

          <section className="card">
            <div className="card-header">
              <h2 className="card-title">Recent activity</h2>
              <Link className="section-link" href="/student/history">
                Full history →
              </Link>
            </div>
            <div className="card-body">
              {activity.map((item) => (
                <div className="activity-mini" key={item.title}>
                  <span className="feed-glyph" data-tone={item.tone} aria-hidden="true">
                    <BookOpen />
                  </span>
                  <div>
                    <p>
                      <strong>{item.title}</strong>
                    </p>
                    <p>{item.context}</p>
                    <time>{item.time}</time>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="stack">
          <section className="card">
            <div className="card-header">
              <h2 className="card-title">Account</h2>
            </div>
            <div className="card-body" style={{ fontSize: 12, color: "var(--ink-2)", display: "flex", flexDirection: "column", gap: 10 }}>
              <div className="row-between">
                <span>Email</span>
                <strong style={{ color: "var(--ink)", fontWeight: 500 }}>ayesha.khan@example.com</strong>
              </div>
              <div className="row-between">
                <span>Plan</span>
                <span className="badge badge-primary">Plus</span>
              </div>
              <div className="row-between">
                <span>Timezone</span>
                <strong style={{ color: "var(--ink)", fontWeight: 500 }}>Asia/Karachi</strong>
              </div>
              <div className="row-between">
                <span>Language</span>
                <strong style={{ color: "var(--ink)", fontWeight: 500 }}>English</strong>
              </div>
            </div>
          </section>

          <section className="card">
            <div className="card-header">
              <h2 className="card-title">Achievements</h2>
            </div>
            <div className="card-body">
              <div className="achievements">
                {achievements.map((item) => {
                  const Icon = item.icon;
                  return (
                    <span className="achievement" key={item.label}>
                      <i>
                        <Icon aria-hidden="true" />
                      </i>
                      {item.label}
                    </span>
                  );
                })}
              </div>
            </div>
          </section>

          <section className="card">
            <div className="card-header">
              <h2 className="card-title">Certificates</h2>
              <Link className="section-link" href="/student/certificates">
                All →
              </Link>
            </div>
            <div className="card-body">
              {certificates.slice(0, 2).map((cert) => (
                <div className="list-row" key={cert.id}>
                  <span className="feed-glyph" data-tone="warning" aria-hidden="true">
                    <Award />
                  </span>
                  <div className="grow">
                    <div className="row-title">{cert.courseTitle}</div>
                    <div className="row-sub">
                      {cert.grade} · {cert.credential}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      <Modal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        title="Edit profile"
        description="This information appears on your student profile and discussion posts."
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setEditOpen(false)}>
              Cancel
            </button>
            <button type="button" className="btn btn-primary" onClick={save}>
              Save profile
            </button>
          </>
        }
      >
        <div className="stack">
          <div className="field-row">
            <div className="field">
              <label className="label" htmlFor="pf-name">Name</label>
              <input id="pf-name" className="input" value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} />
            </div>
            <div className="field">
              <label className="label" htmlFor="pf-location">Location</label>
              <input id="pf-location" className="input" value={draft.location} onChange={(event) => setDraft({ ...draft, location: event.target.value })} />
            </div>
          </div>
          <div className="field">
            <label className="label" htmlFor="pf-headline">Headline</label>
            <input id="pf-headline" className="input" value={draft.headline} onChange={(event) => setDraft({ ...draft, headline: event.target.value })} />
          </div>
          <div className="field">
            <label className="label" htmlFor="pf-bio">Bio</label>
            <textarea id="pf-bio" className="textarea" value={draft.bio} onChange={(event) => setDraft({ ...draft, bio: event.target.value })} />
          </div>
          <div className="field">
            <label className="label" htmlFor="pf-site">Website</label>
            <input id="pf-site" className="input" value={draft.website} onChange={(event) => setDraft({ ...draft, website: event.target.value })} />
          </div>
          <div className="field">
            <span className="label">Interests</span>
            <div className="interest-list">
              {allInterests.map((interest) => {
                const active = draft.interests.includes(interest);
                return (
                  <button
                    key={interest}
                    type="button"
                    className={`interest-chip${active ? " is-active" : ""}`}
                    aria-pressed={active}
                    onClick={() =>
                      setDraft({
                        ...draft,
                        interests: active ? draft.interests.filter((item) => item !== interest) : [...draft.interests, interest],
                      })
                    }
                  >
                    {interest}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
}
