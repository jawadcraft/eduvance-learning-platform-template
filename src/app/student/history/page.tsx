"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { BookOpen, ClipboardList, Download, FileQuestion, History } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { allLessons } from "@/data/courses";
import { quizzes } from "@/data/quizzes";
import { assignments } from "@/data/assignments";
import { downloadCsv, formatDate } from "@/lib/utils";
import { PageHeader } from "@/components/ui/PageHeader";
import { EmptyState } from "@/components/ui/Feedback";

type Kind = "lesson" | "quiz" | "assignment";

interface HistoryItem {
  id: string;
  kind: Kind;
  title: string;
  context: string;
  date: string;
  detail: string;
}

const kindMeta: Record<Kind, { icon: typeof BookOpen; label: string; tone: string }> = {
  lesson: { icon: BookOpen, label: "Lesson", tone: "primary" },
  quiz: { icon: FileQuestion, label: "Assessment", tone: "warning" },
  assignment: { icon: ClipboardList, label: "Assignment", tone: "accent" },
};

export default function HistoryPage() {
  const completedIds = useAppStore((state) => state.completedLessonIds);
  const quizAttempts = useAppStore((state) => state.quizAttempts);
  const submissions = useAppStore((state) => state.submissions);
  const [filter, setFilter] = useState<"all" | Kind>("all");

  const items = useMemo<HistoryItem[]>(() => {
    const lessons = allLessons
      .filter((lesson) => completedIds.includes(lesson.id))
      .map((lesson, index) => ({
        id: `lesson-${lesson.id}`,
        kind: "lesson" as Kind,
        title: lesson.title,
        context: lesson.courseTitle,
        date: `2026-12-${String(Math.max(1, 10 - Math.floor(index / 2))).padStart(2, "0")}`,
        detail: `${lesson.type} · ${lesson.duration}`,
      }));

    const quizItems = quizAttempts.map((attempt) => {
      const quiz = quizzes.find((item) => item.id === attempt.quizId);
      return {
        id: `quiz-${attempt.quizId}`,
        kind: "quiz" as Kind,
        title: quiz?.title ?? "Assessment",
        context: "Quiz attempt",
        date: attempt.submittedAt.slice(0, 10),
        detail: `Scored ${attempt.score}%`,
      };
    });

    const submissionItems = submissions.map((submission) => {
      const assignment = assignments.find((item) => item.id === submission.assignmentId);
      return {
        id: `sub-${submission.assignmentId}`,
        kind: "assignment" as Kind,
        title: assignment?.title ?? "Assignment",
        context: "Submission",
        date: submission.submittedAt,
        detail: submission.fileName,
      };
    });

    return [...lessons, ...quizItems, ...submissionItems].sort((a, b) => b.date.localeCompare(a.date));
  }, [completedIds, quizAttempts, submissions]);

  const visible = items.filter((item) => filter === "all" || item.kind === filter);
  const groups = useMemo(() => {
    const map = new Map<string, HistoryItem[]>();
    visible.forEach((item) => {
      const list = map.get(item.date) ?? [];
      list.push(item);
      map.set(item.date, list);
    });
    return Array.from(map.entries()).sort((a, b) => b[0].localeCompare(a[0]));
  }, [visible]);

  return (
    <>
      <PageHeader
        title="Learning history"
        description="A record of lessons, assessments, and submissions. Useful when you need to remember what you already did."
        actions={
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() =>
              downloadCsv(
                "eduvance-history.csv",
                items.map((item) => ({ date: item.date, type: item.kind, title: item.title, context: item.context, detail: item.detail })),
              )
            }
          >
            <Download aria-hidden="true" /> Export history
          </button>
        }
      />

      <div className="summary-strip" style={{ gridTemplateColumns: "repeat(3, 1fr)", marginBottom: 18 }}>
        <div>
          <span>Lessons completed</span>
          <strong>{completedIds.length}</strong>
        </div>
        <div>
          <span>Assessments taken</span>
          <strong>{quizAttempts.length}</strong>
        </div>
        <div>
          <span>Submissions</span>
          <strong>{submissions.length}</strong>
        </div>
      </div>

      <div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginBottom: 20 }}>
        {[
          { value: "all", label: "Everything" },
          { value: "lesson", label: "Lessons" },
          { value: "quiz", label: "Assessments" },
          { value: "assignment", label: "Assignments" },
        ].map((option) => (
          <button
            key={option.value}
            type="button"
            className="chip"
            aria-pressed={filter === option.value}
            onClick={() => setFilter(option.value as "all" | Kind)}
          >
            {option.label}
          </button>
        ))}
      </div>

      {groups.length ? (
        <div className="timeline">
          {groups.map(([date, entries]) => (
            <section className="timeline-group" key={date}>
              <p className="timeline-date">{formatDate(date)}</p>
              <div className="timeline-items">
                {entries.map((item) => {
                  const meta = kindMeta[item.kind];
                  const Icon = meta.icon;
                  return (
                    <div className="timeline-item" key={item.id}>
                      <span className="feed-glyph" data-tone={meta.tone} aria-hidden="true">
                        <Icon />
                      </span>
                      <div style={{ minWidth: 0, flex: 1 }}>
                        <p style={{ fontSize: 13, fontWeight: 500, color: "var(--ink)" }}>{item.title}</p>
                        <p style={{ fontSize: 11, color: "var(--ink-3)", marginTop: 1 }}>
                          {item.context} · {item.detail}
                        </p>
                      </div>
                      <span className="badge badge-neutral">{meta.label}</span>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="card">
          <EmptyState
            icon={<History />}
            title="No history in this view"
            description="Complete a lesson or take an assessment and it will be recorded here."
            action={
              <Link className="btn btn-secondary" href="/student/courses">
                Go to my courses
              </Link>
            }
          />
        </div>
      )}
    </>
  );
}
