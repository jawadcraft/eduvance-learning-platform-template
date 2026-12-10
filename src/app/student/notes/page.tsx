"use client";

import { useState } from "react";
import Link from "next/link";
import { NotebookPen, Plus, Search, Trash2 } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { useToastStore } from "@/store/useToastStore";
import { courseById, courses } from "@/data/courses";
import { formatDate } from "@/lib/utils";
import { PageHeader } from "@/components/ui/PageHeader";
import { EmptyState } from "@/components/ui/Feedback";
import { Modal } from "@/components/ui/Overlays";

export default function NotesPage() {
  const notes = useAppStore((state) => state.notes);
  const addNote = useAppStore((state) => state.addNote);
  const deleteNote = useAppStore((state) => state.deleteNote);
  const push = useToastStore((state) => state.push);
  const [query, setQuery] = useState("");
  const [courseFilter, setCourseFilter] = useState("all");
  const [composer, setComposer] = useState(false);
  const [composerCourse, setComposerCourse] = useState(courses[0].id);
  const [composerLesson, setComposerLesson] = useState(courses[0].modules[0].lessons[0].id);
  const [composerBody, setComposerBody] = useState("");

  const composerCourseData = courseById(composerCourse) ?? courses[0];

  const visible = notes.filter((note) => {
    const matchesQuery =
      !query.trim() ||
      `${note.body} ${note.lessonTitle} ${note.courseTitle}`.toLowerCase().includes(query.trim().toLowerCase());
    const matchesCourse = courseFilter === "all" || note.courseId === courseFilter;
    return matchesQuery && matchesCourse;
  });

  const saveNote = () => {
    if (!composerBody.trim()) {
      push({ tone: "warning", title: "Nothing to save", description: "Write a sentence first." });
      return;
    }
    const lesson = composerCourseData.modules.flatMap((module) => module.lessons).find((item) => item.id === composerLesson);
    addNote({
      lessonId: composerLesson,
      courseId: composerCourseData.id,
      courseTitle: composerCourseData.title,
      lessonTitle: lesson?.title ?? "Course note",
      body: composerBody.trim(),
    });
    setComposerBody("");
    setComposer(false);
    push({ tone: "success", title: "Note saved" });
  };

  return (
    <>
      <PageHeader
        title="Notes"
        description="Everything you wrote while learning, kept together and searchable. Stored in this browser."
        actions={
          <button type="button" className="btn btn-primary" onClick={() => setComposer(true)}>
            <Plus aria-hidden="true" /> New note
          </button>
        }
      />

      <div className="row-between" style={{ marginBottom: 18, gap: 12 }}>
        <div className="input-wrap" style={{ maxWidth: 320, flex: 1 }}>
          <Search aria-hidden="true" />
          <input
            className="input"
            type="search"
            placeholder="Search notes…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Search notes"
          />
        </div>
        <select className="select" style={{ maxWidth: 240 }} value={courseFilter} onChange={(event) => setCourseFilter(event.target.value)} aria-label="Filter notes by course">
          <option value="all">All courses</option>
          {Array.from(new Set(notes.map((note) => note.courseId))).map((id) => (
            <option value={id} key={id}>
              {courseById(id)?.title ?? id}
            </option>
          ))}
        </select>
      </div>

      {visible.length ? (
        <div className="grid grid-2">
          {visible.map((note) => (
            <article className="note-card" key={note.id}>
              <p className="note-quote">“{note.body}”</p>
              <p className="note-source">
                <NotebookPen size={11} aria-hidden="true" /> {note.lessonTitle} ·{" "}
                <Link href={`/student/learn/${note.courseId}`} style={{ color: "var(--primary)" }}>
                  {note.courseTitle}
                </Link>
              </p>
              <div className="note-foot">
                <span>{formatDate(note.createdAt.slice(0, 10))}</span>
                <button
                  type="button"
                  className="btn-icon btn-icon-sm"
                  onClick={() => {
                    deleteNote(note.id);
                    push({ tone: "info", title: "Note deleted" });
                  }}
                  aria-label="Delete note"
                >
                  <Trash2 aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="card">
          <EmptyState
            icon={<NotebookPen />}
            title="No notes here yet"
            description="Search something else, or write your first note. The player saves notes automatically."
            action={
              <button type="button" className="btn btn-secondary" onClick={() => setComposer(true)}>
                Write a note
              </button>
            }
          />
        </div>
      )}

      <Modal
        open={composer}
        onClose={() => setComposer(false)}
        title="New note"
        description="Tie a thought to the lesson it came from."
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setComposer(false)}>
              Cancel
            </button>
            <button type="button" className="btn btn-primary" onClick={saveNote}>
              Save note
            </button>
          </>
        }
      >
        <div className="stack">
          <div className="field">
            <label className="label" htmlFor="note-course">
              Course
            </label>
            <select
              id="note-course"
              className="select"
              value={composerCourse}
              onChange={(event) => {
                const next = courseById(event.target.value) ?? courses[0];
                setComposerCourse(next.id);
                setComposerLesson(next.modules[0].lessons[0].id);
              }}
            >
              {courses.map((course) => (
                <option value={course.id} key={course.id}>
                  {course.title}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label className="label" htmlFor="note-lesson">
              Lesson
            </label>
            <select id="note-lesson" className="select" value={composerLesson} onChange={(event) => setComposerLesson(event.target.value)}>
              {composerCourseData.modules.flatMap((module) =>
                module.lessons.map((lesson) => (
                  <option value={lesson.id} key={lesson.id}>
                    {module.title} · {lesson.title}
                  </option>
                )),
              )}
            </select>
          </div>
          <div className="field">
            <label className="label" htmlFor="note-body">
              Note
            </label>
            <textarea
              id="note-body"
              className="textarea"
              placeholder="What did you learn, question, or want to try?"
              value={composerBody}
              onChange={(event) => setComposerBody(event.target.value)}
            />
          </div>
        </div>
      </Modal>
    </>
  );
}
