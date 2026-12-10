"use client";

import { useCallback, useEffect, useState } from "react";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  RotateCcw,
  XCircle,
} from "lucide-react";
import type { Quiz } from "@/types";
import { useAppStore } from "@/store/useAppStore";
import { useToastStore } from "@/store/useToastStore";
import { Modal } from "@/components/ui/Overlays";

function clock(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export function QuizRunner({ quiz, onExit }: { quiz: Quiz; onExit: () => void }) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [current, setCurrent] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(quiz.durationMinutes * 60);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [showExplanations, setShowExplanations] = useState(false);
  const recordAttempt = useAppStore((state) => state.recordQuizAttempt);
  const push = useToastStore((state) => state.push);

  const question = quiz.questions[current];
  const answeredCount = Object.keys(answers).length;
  const correctCount = quiz.questions.filter((item) => answers[item.id] === item.correctIndex).length;

  const finish = useCallback(() => {
    if (submitted) return;
    const correct = quiz.questions.filter((item) => answers[item.id] === item.correctIndex).length;
    const finalScore = Math.round((correct / quiz.questions.length) * 100);
    setScore(finalScore);
    setSubmitted(true);
    setConfirmOpen(false);
    recordAttempt({
      quizId: quiz.id,
      answers,
      score: finalScore,
      submittedAt: new Date().toISOString(),
    });
    push({
      tone: finalScore >= quiz.passingScore ? "success" : "warning",
      title: finalScore >= quiz.passingScore ? "Assessment passed" : "Assessment complete",
      description: `${finalScore}% · ${correct} of ${quiz.questions.length} correct.`,
    });
  }, [answers, quiz, recordAttempt, push, submitted]);

  useEffect(() => {
    if (submitted) return;
    const timer = window.setInterval(() => setSecondsLeft((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [submitted]);

  useEffect(() => {
    if (secondsLeft === 0 && !submitted) finish();
  }, [secondsLeft, submitted, finish]);

  if (submitted) {
    const passed = score >= quiz.passingScore;
    return (
      <div className="quiz-shell">
        <div className="quiz-top">
          <button type="button" className="btn btn-ghost btn-sm" onClick={onExit}>
            <ChevronLeft aria-hidden="true" /> Back to assessments
          </button>
          <span className="badge badge-neutral">{quiz.title}</span>
        </div>

        <div className="card quiz-card">
          <div className="quiz-result">
            <div className="quiz-score" style={!passed ? { color: "var(--warning)" } : undefined}>
              {score}%
            </div>
            <span className={`badge ${passed ? "badge-success" : "badge-warning"}`}>
              {passed ? "Passed" : "Below passing score"}
            </span>
            <h2 style={{ fontSize: "var(--text-xl)" }}>{quiz.title}</h2>
            <p style={{ fontSize: 13, color: "var(--ink-2)", maxWidth: "46ch" }}>
              You answered {correctCount} of {quiz.questions.length} correctly. The passing score is{" "}
              {quiz.passingScore}%. Your result was saved to this browser.
            </p>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center", marginTop: 6 }}>
              <button type="button" className="btn btn-secondary" onClick={() => setShowExplanations((value) => !value)}>
                {showExplanations ? "Hide" : "Review"} answers
              </button>
              <button type="button" className="btn btn-secondary" onClick={onExit}>
                <RotateCcw aria-hidden="true" /> Back to the list
              </button>
            </div>
          </div>
        </div>

        {showExplanations ? (
          <div className="card" style={{ marginTop: 16, padding: "var(--space-5)" }}>
            {quiz.questions.map((item, index) => {
              const chosen = answers[item.id];
              const correct = chosen === item.correctIndex;
              return (
                <div className="quiz-review" key={item.id}>
                  <div style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                    <span style={{ color: correct ? "var(--success)" : "var(--danger)", marginTop: 2 }} aria-hidden="true">
                      {correct ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <p style={{ fontSize: 13, fontWeight: 600, color: "var(--ink)", lineHeight: 1.4 }}>
                        {index + 1}. {item.prompt}
                      </p>
                      <p style={{ fontSize: 11, color: "var(--ink-2)", marginTop: 6 }}>
                        Your answer:{" "}
                        <strong style={{ color: correct ? "var(--success)" : "var(--danger)" }}>
                          {chosen !== undefined ? item.options[chosen] : "Not answered"}
                        </strong>
                      </p>
                      {!correct ? (
                        <p style={{ fontSize: 11, color: "var(--ink-2)", marginTop: 2 }}>
                          Correct answer: <strong style={{ color: "var(--success)" }}>{item.options[item.correctIndex]}</strong>
                        </p>
                      ) : null}
                      <p className="quiz-explain">{item.explanation}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <div className="quiz-shell">
      <div className="quiz-top">
        <button type="button" className="btn btn-ghost btn-sm" onClick={onExit}>
          <ChevronLeft aria-hidden="true" /> Exit assessment
        </button>
        <div className="quiz-progress">
          <span>
            Question {current + 1} of {quiz.questions.length}
          </span>
          <div className="progress">
            <div className="progress-bar" style={{ width: `${((current + 1) / quiz.questions.length) * 100}%` }} />
          </div>
          <span>{answeredCount} answered</span>
        </div>
        <span className={`quiz-timer${secondsLeft < 120 ? " is-low" : ""}`} aria-live="polite">
          <Clock aria-hidden="true" /> {clock(secondsLeft)}
        </span>
      </div>

      <div className="card quiz-card">
        <p className="quiz-q-num">
          Question {current + 1} · {quiz.title}
        </p>
        <p className="quiz-prompt">{question.prompt}</p>
        <div className="quiz-options" role="radiogroup" aria-label="Answer options">
          {question.options.map((option, index) => (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={answers[question.id] === index}
              className="quiz-option"
              data-selected={answers[question.id] === index}
              onClick={() => setAnswers((value) => ({ ...value, [question.id]: index }))}
            >
              <span className="opt-letter" aria-hidden="true">
                {String.fromCharCode(65 + index)}
              </span>
              {option}
            </button>
          ))}
        </div>

        <div className="quiz-nav">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setCurrent((value) => Math.max(0, value - 1))}
            disabled={current === 0}
          >
            <ChevronLeft aria-hidden="true" /> Previous
          </button>
          <div className="question-dots" role="group" aria-label="Question navigation">
            {quiz.questions.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className={`question-dot${answers[item.id] !== undefined ? " is-answered" : ""}${index === current ? " is-current" : ""}`}
                onClick={() => setCurrent(index)}
                aria-label={`Go to question ${index + 1}${answers[item.id] !== undefined ? ", answered" : ""}`}
                aria-current={index === current ? "true" : undefined}
              >
                {index + 1}
              </button>
            ))}
          </div>
          {current < quiz.questions.length - 1 ? (
            <button type="button" className="btn btn-primary btn-sm" onClick={() => setCurrent((value) => value + 1)}>
              Next <ChevronRight aria-hidden="true" />
            </button>
          ) : (
            <button type="button" className="btn btn-primary btn-sm" onClick={() => setConfirmOpen(true)}>
              <Flag aria-hidden="true" /> Submit
            </button>
          )}
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12, gap: 12, flexWrap: "wrap" }}>
        <p style={{ fontSize: 11, color: "var(--ink-3)" }}>
          The timer stops when you submit. Unanswered questions count as incorrect.
        </p>
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => setConfirmOpen(true)}>
          Submit assessment
        </button>
      </div>

      <Modal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="Submit this assessment?"
        description="You can review your answers before submitting, but not after."
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setConfirmOpen(false)}>
              Keep working
            </button>
            <button type="button" className="btn btn-primary" onClick={finish}>
              Submit now
            </button>
          </>
        }
      >
        <div className="panel" style={{ fontSize: 13 }}>
          <div className="row-between">
            <span style={{ color: "var(--ink-2)" }}>Answered</span>
            <strong>
              {answeredCount} of {quiz.questions.length}
            </strong>
          </div>
          <div className="row-between" style={{ marginTop: 6 }}>
            <span style={{ color: "var(--ink-2)" }}>Time remaining</span>
            <strong className="tabular">{clock(secondsLeft)}</strong>
          </div>
          <div className="row-between" style={{ marginTop: 6 }}>
            <span style={{ color: "var(--ink-2)" }}>Passing score</span>
            <strong>{quiz.passingScore}%</strong>
          </div>
        </div>
        {answeredCount < quiz.questions.length ? (
          <p style={{ fontSize: 12, color: "var(--warning)", marginTop: 10 }}>
            {quiz.questions.length - answeredCount} question(s) are unanswered.
          </p>
        ) : null}
      </Modal>
    </div>
  );
}
