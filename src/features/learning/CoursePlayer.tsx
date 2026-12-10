"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Fullscreen,
  Gauge,
  ListVideo,
  Maximize,
  MessageSquare,
  Minimize,
  NotebookPen,
  Pause,
  Play,
  Settings2,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Check,
} from "lucide-react";
import type { Course } from "@/types";
import { useAppStore } from "@/store/useAppStore";
import { useToastStore } from "@/store/useToastStore";
import { instructorById } from "@/data/instructors";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Tabs } from "@/components/ui/Tabs";

function durationSeconds(value: string): number {
  const mmss = value.match(/^(\d+):(\d+)$/);
  if (mmss) return Number(mmss[1]) * 60 + Number(mmss[2]);
  const mins = value.match(/(\d+)\s*min/);
  if (mins) return Number(mins[1]) * 60;
  return 360;
}

function formatTime(totalSeconds: number): string {
  const seconds = Math.max(0, Math.round(totalSeconds));
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(rest).padStart(2, "0")}`;
}

const initialComments = [
  {
    id: "comment-1",
    author: "Hamza Sheikh",
    initials: "HS",
    accent: "#6F8F6E",
    body: "The naming example finally made the difference between semantic and primitive click for me.",
    time: "2 hours ago",
    instructor: false,
  },
  {
    id: "comment-2",
    author: "Zara Siddiqui",
    initials: "ZS",
    accent: "#235C46",
    body: "Worth adding: if a name needs a comment to explain it, it is probably doing two jobs. Split it.",
    time: "1 hour ago",
    instructor: true,
  },
];

const resources = [
  { name: "Token worksheet", type: "PDF", size: "820 KB" },
  { name: "Audit checklist", type: "MD", size: "14 KB" },
  { name: "Lesson slides", type: "PDF", size: "3.2 MB" },
];

export function CoursePlayer({ course }: { course: Course }) {
  const completedIds = useAppStore((state) => state.completedLessonIds);
  const toggleLesson = useAppStore((state) => state.toggleLessonComplete);
  const bookmarkIds = useAppStore((state) => state.bookmarkedLessonIds);
  const toggleBookmark = useAppStore((state) => state.toggleLessonBookmark);
  const notes = useAppStore((state) => state.notes);
  const addNote = useAppStore((state) => state.addNote);
  const push = useToastStore((state) => state.push);
  const instructor = instructorById(course.instructorId);

  const allLessons = useMemo(
    () =>
      course.modules.flatMap((module) =>
        module.lessons.map((lesson) => ({ ...lesson, moduleId: module.id, moduleTitle: module.title })),
      ),
    [course],
  );

  const firstIncomplete = allLessons.find((lesson) => !completedIds.includes(lesson.id)) ?? allLessons[0];
  const [activeId, setActiveId] = useState(firstIncomplete?.id ?? "");
  const active = allLessons.find((lesson) => lesson.id === activeId) ?? allLessons[0];
  const activeIndex = allLessons.findIndex((lesson) => lesson.id === active?.id);
  const duration = durationSeconds(active?.duration ?? "10:00");

  const [expanded, setExpanded] = useState<string[]>(course.modules.map((module) => module.id));
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [muted, setMuted] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [quality, setQuality] = useState("1080p");
  const [fullscreen, setFullscreen] = useState(false);
  const [tab, setTab] = useState("overview");
  const [noteDraft, setNoteDraft] = useState("");
  const [comments, setComments] = useState(initialComments);
  const [commentDraft, setCommentDraft] = useState("");
  const stageRef = useRef<HTMLDivElement>(null);

  const done = allLessons.filter((lesson) => completedIds.includes(lesson.id)).length;
  const progress = allLessons.length ? Math.round((done / allLessons.length) * 100) : 0;
  const isDone = active ? completedIds.includes(active.id) : false;
  const isBookmarked = active ? bookmarkIds.includes(active.id) : false;
  const courseNotes = notes.filter((note) => note.courseId === course.id);

  useEffect(() => {
    setElapsed(0);
    setPlaying(false);
  }, [activeId]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setElapsed((value) => {
        const next = value + speed;
        if (next >= duration) {
          setPlaying(false);
          return duration;
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [playing, speed, duration]);

  useEffect(() => {
    const onChange = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  if (!active) return null;

  const goTo = (offset: number) => {
    const next = allLessons[activeIndex + offset];
    if (next) setActiveId(next.id);
  };

  const togglePlay = () => {
    if (elapsed >= duration) setElapsed(0);
    setPlaying((value) => !value);
  };

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await stageRef.current?.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      push({ tone: "warning", title: "Fullscreen unavailable", description: "Your browser blocked the request." });
    }
  };

  const seek = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    setElapsed(ratio * duration);
  };

  const markCompleteAndNext = () => {
    if (!isDone) {
      toggleLesson(active.id);
      push({ tone: "success", title: "Lesson complete", description: active.title });
    }
    goTo(1);
  };

  return (
    <div className="immersive-shell" data-role="student">
      <header className="player-topbar">
        <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0 }}>
          <Link href="/student/courses" className="btn-icon" aria-label="Back to my courses">
            <ArrowLeft aria-hidden="true" />
          </Link>
          <Link href="/" className="brand" aria-label="EDUVANCE home">
            <span className="brand-mark" aria-hidden="true">
              <span>E</span>
            </span>
            <span className="brand-word">EDUVANCE</span>
          </Link>
          <span className="player-topbar-sep" aria-hidden="true" />
          <span className="player-topbar-course">{course.title}</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span className="badge badge-neutral">{progress}% complete</span>
          <ThemeToggle />
          <Link href={`/student/courses/${course.id}`} className="btn btn-secondary btn-sm">
            Exit player
          </Link>
        </div>
      </header>

      <div className="player-shell">
        <div className="player-main">
          <div className="player-stage" ref={stageRef}>
            <div className="player-stage-top">
              <span className="badge">
                <ListVideo size={12} aria-hidden="true" /> Lesson {activeIndex + 1} of {allLessons.length}
              </span>
              <span className="badge">{quality} · Demo playback</span>
            </div>

            <div className="player-stage-center">
              <button type="button" className="player-play" onClick={togglePlay} aria-label={playing ? "Pause lesson" : "Play lesson"}>
                {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
              </button>
              <div className="player-caption">
                <strong>{active.title}</strong>
                {active.moduleTitle} · {active.duration} · No media is streamed in this demo
              </div>
            </div>

            <div className="player-controls">
              <div
                className="player-scrub"
                role="slider"
                tabIndex={0}
                aria-label="Lesson position"
                aria-valuemin={0}
                aria-valuemax={Math.round(duration)}
                aria-valuenow={Math.round(elapsed)}
                aria-valuetext={`${formatTime(elapsed)} of ${formatTime(duration)}`}
                onClick={seek}
                onKeyDown={(event) => {
                  if (event.key === "ArrowRight") setElapsed((value) => Math.min(duration, value + 10));
                  if (event.key === "ArrowLeft") setElapsed((value) => Math.max(0, value - 10));
                }}
              >
                <div className="player-scrub-fill" style={{ width: `${(elapsed / duration) * 100}%` }} />
              </div>
              <div className="player-control-row">
                <button type="button" className="pc-btn" onClick={togglePlay} aria-label={playing ? "Pause" : "Play"}>
                  {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
                </button>
                <button type="button" className="pc-btn" onClick={() => goTo(-1)} aria-label="Previous lesson" disabled={activeIndex === 0}>
                  <SkipBack aria-hidden="true" />
                </button>
                <button type="button" className="pc-btn" onClick={() => goTo(1)} aria-label="Next lesson" disabled={activeIndex === allLessons.length - 1}>
                  <SkipForward aria-hidden="true" />
                </button>
                <button type="button" className="pc-btn" onClick={() => setMuted((value) => !value)} aria-label={muted ? "Unmute" : "Mute"}>
                  {muted ? <VolumeX aria-hidden="true" /> : <Volume2 aria-hidden="true" />}
                </button>
                <span className="time">
                  {formatTime(elapsed)} / {formatTime(duration)}
                </span>
                <span className="pc-spacer" />
                <label className="sr-only" htmlFor="player-speed">
                  Playback speed
                </label>
                <select
                  id="player-speed"
                  className="pc-select"
                  value={speed}
                  onChange={(event) => setSpeed(Number(event.target.value))}
                  title="Playback speed"
                >
                  {[0.75, 1, 1.25, 1.5, 2].map((value) => (
                    <option key={value} value={value}>
                      {value}×
                    </option>
                  ))}
                </select>
                <label className="sr-only" htmlFor="player-quality">
                  Video quality
                </label>
                <select
                  id="player-quality"
                  className="pc-select"
                  value={quality}
                  onChange={(event) => setQuality(event.target.value)}
                  title="Video quality"
                >
                  {["Auto", "1080p", "720p", "480p"].map((value) => (
                    <option key={value} value={value}>
                      {value}
                    </option>
                  ))}
                </select>
                <button type="button" className="pc-btn" onClick={toggleFullscreen} aria-label={fullscreen ? "Exit fullscreen" : "Enter fullscreen"}>
                  {fullscreen ? <Minimize aria-hidden="true" /> : <Maximize aria-hidden="true" />}
                </button>
              </div>
            </div>
          </div>

          <div className="player-info">
            <div className="player-info-head">
              <div style={{ minWidth: 0 }}>
                <h1>{active.title}</h1>
                <p className="course-line">
                  <span className="badge badge-primary">{course.category}</span> {active.moduleTitle} · Lesson{" "}
                  {activeIndex + 1} · {active.duration}
                </p>
              </div>
              <div className="player-toolbar">
                <button
                  type="button"
                  className={`btn btn-sm ${isDone ? "btn-soft" : "btn-secondary"}`}
                  onClick={() => {
                    toggleLesson(active.id);
                    push({
                      tone: isDone ? "info" : "success",
                      title: isDone ? "Marked incomplete" : "Lesson complete",
                      description: active.title,
                    });
                  }}
                  aria-pressed={isDone}
                >
                  <CheckCircle2 aria-hidden="true" /> {isDone ? "Completed" : "Mark complete"}
                </button>
                <button
                  type="button"
                  className="btn-icon"
                  onClick={() => toggleBookmark(active.id)}
                  aria-label={isBookmarked ? "Remove bookmark" : "Bookmark lesson"}
                  aria-pressed={isBookmarked}
                  style={isBookmarked ? { color: "var(--primary)" } : undefined}
                >
                  <Bookmark fill={isBookmarked ? "currentColor" : "none"} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="btn-icon"
                  onClick={() => setTab("notes")}
                  aria-label="Lesson notes"
                >
                  <NotebookPen aria-hidden="true" />
                </button>
              </div>
            </div>

            <Tabs
              ariaLabel="Lesson details"
              className="player-tabs"
              value={tab}
              onChange={setTab}
              items={[
                { value: "overview", label: "Overview" },
                { value: "notes", label: "Notes", count: courseNotes.length },
                { value: "discussion", label: "Discussion", count: comments.length },
                { value: "resources", label: "Resources", count: resources.length },
              ]}
            />

            {tab === "overview" ? (
              <div className="player-tab-body">
                <h3>About this lesson</h3>
                <p>
                  {active.title} is part of {active.moduleTitle}, in {course.title}. The lesson mixes a
                  short walkthrough with a worked example, then asks you to apply the idea to your own
                  work.
                </p>
                <p>
                  Take notes as you go. Everything in this player is tied to your account: completed
                  lessons, bookmarks, and notes stay with the course.
                </p>
                <div className="panel" style={{ marginTop: 14 }}>
                  <p style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--ink-3)", fontWeight: 600, marginBottom: 6 }}>
                    Instructor note · {instructor.name}
                  </p>
                  <p style={{ fontSize: 13, color: "var(--ink-2)", lineHeight: 1.6 }}>
                    Do not rush the exercise. The point is not the artifact you produce; it is the
                    decision you can explain afterwards. If you get stuck, post it in the discussion
                    with one sentence of context.
                  </p>
                </div>
                <ul style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 7 }}>
                  {course.objectives.slice(0, 3).map((objective) => (
                    <li key={objective} style={{ display: "flex", gap: 8, fontSize: 12, color: "var(--ink-2)" }}>
                      <Check size={13} style={{ color: "var(--success)", flex: "none", marginTop: 2 }} aria-hidden="true" />
                      {objective}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {tab === "notes" ? (
              <div className="player-tab-body">
                <h3>Your notes for this course</h3>
                <div className="field">
                  <label className="label" htmlFor="note-draft">
                    New note · {active.title}
                  </label>
                  <textarea
                    id="note-draft"
                    className="textarea"
                    placeholder="A thought, a question, something you want to try…"
                    value={noteDraft}
                    onChange={(event) => setNoteDraft(event.target.value)}
                  />
                  <div className="row-between">
                    <span className="hint">Notes are saved in this browser.</span>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      disabled={!noteDraft.trim()}
                      onClick={() => {
                        addNote({
                          lessonId: active.id,
                          courseId: course.id,
                          courseTitle: course.title,
                          lessonTitle: active.title,
                          body: noteDraft.trim(),
                        });
                        setNoteDraft("");
                        push({ tone: "success", title: "Note saved" });
                      }}
                    >
                      Save note
                    </button>
                  </div>
                </div>
                <div className="stack-sm" style={{ marginTop: 16 }}>
                  {courseNotes.length ? (
                    courseNotes.map((note) => (
                      <div className="panel" key={note.id}>
                        <p style={{ fontSize: 10, color: "var(--ink-3)", textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 600 }}>
                          {note.lessonTitle}
                        </p>
                        <p style={{ fontSize: 13, color: "var(--ink)", marginTop: 4, lineHeight: 1.5 }}>{note.body}</p>
                      </div>
                    ))
                  ) : (
                    <p style={{ fontSize: 12, color: "var(--ink-3)" }}>No notes yet. The first one is the hardest.</p>
                  )}
                </div>
              </div>
            ) : null}

            {tab === "discussion" ? (
              <div className="player-tab-body">
                <h3>Discussion · {comments.length} posts</h3>
                <div className="stack-sm">
                  {comments.map((comment) => (
                    <div className="discussion-item" key={comment.id}>
                      <span className="avatar avatar-sm" style={{ "--avatar-accent": comment.accent } as React.CSSProperties} aria-hidden="true">
                        {comment.initials}
                      </span>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                          <strong style={{ fontSize: 12, color: "var(--ink)" }}>{comment.author}</strong>
                          {comment.instructor ? <span className="badge badge-primary">Instructor</span> : null}
                          <span style={{ fontSize: 10, color: "var(--ink-3)" }}>{comment.time}</span>
                        </div>
                        <p style={{ fontSize: 13, color: "var(--ink-2)", marginTop: 3, lineHeight: 1.55 }}>{comment.body}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="field" style={{ marginTop: 16 }}>
                  <label className="label" htmlFor="discussion-draft">
                    Add to the discussion
                  </label>
                  <textarea
                    id="discussion-draft"
                    className="textarea"
                    style={{ minHeight: 76 }}
                    placeholder="Ask a question or share what you tried…"
                    value={commentDraft}
                    onChange={(event) => setCommentDraft(event.target.value)}
                  />
                  <div className="row-between">
                    <span className="hint">Be specific. Context gets better answers.</span>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      disabled={!commentDraft.trim()}
                      onClick={() => {
                        setComments((current) => [
                          ...current,
                          {
                            id: `comment-${Date.now()}`,
                            author: "Ayesha Khan",
                            initials: "AK",
                            accent: "#235C46",
                            body: commentDraft.trim(),
                            time: "Just now",
                            instructor: false,
                          },
                        ]);
                        setCommentDraft("");
                        push({ tone: "success", title: "Posted to the discussion" });
                      }}
                    >
                      <MessageSquare aria-hidden="true" /> Post
                    </button>
                  </div>
                </div>
              </div>
            ) : null}

            {tab === "resources" ? (
              <div className="player-tab-body">
                <h3>Lesson resources</h3>
                <div className="stack-sm">
                  {resources.map((resource) => (
                    <div className="resource-row" key={resource.name}>
                      <span className="feed-glyph" data-tone="primary">
                        <FileText aria-hidden="true" />
                      </span>
                      <div style={{ minWidth: 0 }}>
                        <div className="row-title">{resource.name}</div>
                        <div className="row-sub">
                          {resource.type} · {resource.size}
                        </div>
                      </div>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        style={{ marginLeft: "auto" }}
                        onClick={() =>
                          push({ tone: "info", title: "Download started · demo", description: resource.name })
                        }
                      >
                        <Download aria-hidden="true" /> Download
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="player-nav">
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => goTo(-1)} disabled={activeIndex === 0}>
                <ChevronLeft aria-hidden="true" /> Previous lesson
              </button>
              <button type="button" className="btn btn-primary btn-sm" onClick={markCompleteAndNext}>
                <CheckCircle2 aria-hidden="true" /> {isDone ? "Next lesson" : "Mark complete & next"}
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => goTo(1)}
                disabled={activeIndex === allLessons.length - 1}
              >
                Next <ChevronRight aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <aside className="player-side" aria-label="Course curriculum">
          <div className="player-side-head">
            <strong>Course content</strong>
            <span>
              {done}/{allLessons.length} lessons
            </span>
          </div>
          <div className="player-progress">
            <div className="meta">
              <span>Your progress</span>
              <span>{progress}%</span>
            </div>
            <div className="progress">
              <div className="progress-bar" style={{ width: `${progress}%` }} />
            </div>
          </div>
          <div className="curriculum-scroll">
            {course.modules.map((module, moduleIndex) => {
              const isOpen = expanded.includes(module.id);
              const moduleDone = module.lessons.filter((lesson) => completedIds.includes(lesson.id)).length;
              return (
                <div className="curriculum-module" key={module.id}>
                  <button
                    type="button"
                    className="curriculum-module-head"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setExpanded((current) =>
                        current.includes(module.id)
                          ? current.filter((id) => id !== module.id)
                          : [...current, module.id],
                      )
                    }
                  >
                    <span className="m-index">{moduleIndex + 1}</span>
                    <span>{module.title}</span>
                    <span style={{ fontSize: 9, color: "var(--ink-3)", flex: "none" }}>
                      {moduleDone}/{module.lessons.length}
                    </span>
                    <ChevronDown aria-hidden="true" />
                  </button>
                  {isOpen ? (
                    <div className="curriculum-lessons">
                      {module.lessons.map((lesson) => {
                        const lessonDone = completedIds.includes(lesson.id);
                        return (
                          <button
                            type="button"
                            key={lesson.id}
                            className={`lesson-row${lesson.id === active.id ? " is-active" : ""}`}
                            onClick={() => setActiveId(lesson.id)}
                            aria-current={lesson.id === active.id ? "true" : undefined}
                          >
                            <span className="lesson-icon" aria-hidden="true">
                              {lessonDone ? <CheckCircle2 /> : <Play />}
                            </span>
                            <span className="lesson-title">{lesson.title}</span>
                            <span className="lesson-dur">{lesson.duration}</span>
                          </button>
                        );
                      })}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
          <div className="player-side-foot">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => toggleBookmark(active.id)}
            >
              <Bookmark fill={isBookmarked ? "currentColor" : "none"} aria-hidden="true" />
              {isBookmarked ? "Bookmarked" : "Bookmark"}
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setTab("notes")}
            >
              <NotebookPen aria-hidden="true" /> Notes
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
