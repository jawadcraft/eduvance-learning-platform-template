"use client";

import { useState } from "react";
import { useAppStore } from "@/store/useAppStore";
import { quizzes } from "@/data/quizzes";
import { courseById } from "@/data/courses";
import { QuizRunner } from "@/features/assessments/QuizRunner";
import { PageHeader } from "@/components/ui/PageHeader";
import { Tabs } from "@/components/ui/Tabs";
import { Modal } from "@/components/ui/Overlays";
import { Clock, ListChecks, RotateCcw, Target } from "lucide-react";

export default function QuizzesPage() {
  const attempts = useAppStore((state) => state.quizAttempts);
  const [tab, setTab] = useState("all");
  const [introId, setIntroId] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);

  const activeQuiz = quizzes.find((quiz) => quiz.id === activeId);
  const introQuiz = quizzes.find((quiz) => quiz.id === introId);

  if (activeQuiz) {
    return <QuizRunner quiz={activeQuiz} onExit={() => setActiveId(null)} />;
  }

  const rows = quizzes.map((quiz) => {
    const attempt = attempts.find((item) => item.quizId === quiz.id);
    const score = attempt?.score ?? quiz.score;
    return { quiz, score, completed: score !== undefined, course: courseById(quiz.courseId) };
  });

  const visible = rows.filter((row) => {
    if (tab === "available") return !row.completed && row.quiz.status !== "upcoming";
    if (tab === "completed") return row.completed;
    if (tab === "upcoming") return row.quiz.status === "upcoming" && !row.completed;
    return true;
  });

  return (
    <>
      <PageHeader
        title="Quizzes & exams"
        description="Timed assessments with explanations. Results are saved in this browser; instructors see the same record."
      />

      <Tabs
        ariaLabel="Assessment groups"
        value={tab}
        onChange={setTab}
        items={[
          { value: "all", label: "All", count: rows.length },
          { value: "available", label: "Available", count: rows.filter((row) => !row.completed && row.quiz.status !== "upcoming").length },
          { value: "completed", label: "Completed", count: rows.filter((row) => row.completed).length },
          { value: "upcoming", label: "Upcoming", count: rows.filter((row) => row.quiz.status === "upcoming" && !row.completed).length },
        ]}
      />

      <div className="quiz-grid" style={{ paddingTop: 18 }}>
        {visible.map(({ quiz, score, completed, course }) => {
          const passed = score !== undefined && score >= quiz.passingScore;
          return (
            <article className="quiz-card-tile" key={quiz.id}>
              <div className="row-between">
                <span className="badge badge-primary">{course?.category}</span>
                <span className="badge badge-neutral">{quiz.questionCount} questions</span>
              </div>
              <div>
                <h3>{quiz.title}</h3>
                <p>{quiz.description}</p>
              </div>
              <div className="quiz-meta">
                <span>
                  <Clock aria-hidden="true" /> {quiz.durationMinutes} min
                </span>
                <span>
                  <Target aria-hidden="true" /> {quiz.passingScore}% to pass
                </span>
                <span>
                  <RotateCcw aria-hidden="true" /> {quiz.attemptsAllowed} attempts
                </span>
              </div>
              {completed ? (
                <div className="row-between" style={{ borderTop: "1px solid var(--border-faint)", paddingTop: 10 }}>
                  <span className={`grade-pill ${passed ? "is-a" : "is-c"}`}>{score}%</span>
                  <span style={{ fontSize: 11, color: passed ? "var(--success)" : "var(--warning)" }}>
                    {passed ? "Passed" : "Below passing"}
                  </span>
                </div>
              ) : null}
              <div className="quiz-card-foot">
                <span className="badge badge-outline">
                  {completed ? "Completed" : quiz.status === "upcoming" ? "Opens Dec 16" : quiz.status === "available" ? "Available" : "Not started"}
                </span>
                {quiz.status === "upcoming" && !completed ? (
                  <button type="button" className="btn btn-secondary btn-sm" disabled>
                    Not yet open
                  </button>
                ) : (
                  <button type="button" className="btn btn-primary btn-sm" onClick={() => setIntroId(quiz.id)}>
                    <ListChecks aria-hidden="true" /> {completed ? "Retake" : "Start"}
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>

      <Modal
        open={Boolean(introQuiz)}
        onClose={() => setIntroId(null)}
        title={introQuiz ? `Before you begin: ${introQuiz.title}` : "Before you begin"}
        description="A short read now saves confusion later."
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setIntroId(null)}>
              Not yet
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                if (!introQuiz) return;
                setActiveId(introQuiz.id);
                setIntroId(null);
              }}
            >
              Begin assessment
            </button>
          </>
        }
      >
        {introQuiz ? (
          <div className="stack">
            <div className="summary-strip" style={{ gridTemplateColumns: "1fr 1fr 1fr" }}>
              <div>
                <span>Questions</span>
                <strong>{introQuiz.questions.length}</strong>
              </div>
              <div>
                <span>Time limit</span>
                <strong>{introQuiz.durationMinutes} min</strong>
              </div>
              <div>
                <span>To pass</span>
                <strong>{introQuiz.passingScore}%</strong>
              </div>
            </div>
            <ul style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: 12, color: "var(--ink-2)", lineHeight: 1.55 }}>
              <li>· The timer starts when you begin and pauses only when you submit.</li>
              <li>· You can move between questions and change answers until you submit.</li>
              <li>· Unanswered questions count as incorrect; there is no penalty for guessing beyond that.</li>
              <li>· After submitting you will see your score and an explanation for every question.</li>
            </ul>
            <p className="hint">This demonstration does not enforce the attempt limit beyond what is stored in your browser.</p>
          </div>
        ) : null}
      </Modal>
    </>
  );
}
