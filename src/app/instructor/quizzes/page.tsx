"use client";

import { useMemo, useState } from "react";
import { Copy, FileQuestion, Pencil, Plus, Search, Trash2, Eye } from "lucide-react";
import { quizzes } from "@/data/quizzes";
import { useToastStore } from "@/store/useToastStore";
import { PageHeader } from "@/components/ui/PageHeader";
import { Tabs } from "@/components/ui/Tabs";
import { Drawer, Modal } from "@/components/ui/Overlays";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { EmptyState } from "@/components/ui/Feedback";

interface BuilderQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}
interface StudioQuiz {
  id: string;
  title: string;
  duration: number;
  passing: number;
  status: "published" | "draft";
  attempts: number;
  questions: BuilderQuestion[];
}

const seed: StudioQuiz[] = [
  {
    id: quizzes[0].id,
    title: quizzes[0].title,
    duration: quizzes[0].durationMinutes,
    passing: quizzes[0].passingScore,
    status: "published",
    attempts: 128,
    questions: quizzes[0].questions.map((question) => ({
      id: question.id,
      prompt: question.prompt,
      options: [...question.options],
      correctIndex: question.correctIndex,
      explanation: question.explanation,
    })),
  },
  {
    id: "sq-2",
    title: "Component API check",
    duration: 10,
    passing: 70,
    status: "draft",
    attempts: 0,
    questions: [
      {
        id: "sq-2-q1",
        prompt: "Which prop pattern keeps a button flexible without exploding the variant count?",
        options: ["One boolean per variation", "Composable children and slots", "A single giant `mode` string", "Copy the component per team"],
        correctIndex: 1,
        explanation: "Slots and composition cover real variation without multiplying booleans. Keep variants for genuinely different intents.",
      },
      {
        id: "sq-2-q2",
        prompt: "What is the most useful thing to document about a component?",
        options: ["Every CSS class", "When to use it, when not to, and what it costs", "The author's name", "The full source code"],
        correctIndex: 1,
        explanation: "Documentation should reduce decisions. Usage guidance and trade-offs do that better than exhaustive reference.",
      },
    ],
  },
];

const emptyQuestion = (): BuilderQuestion => ({
  id: `q-${Date.now()}`,
  prompt: "",
  options: ["", "", "", ""],
  correctIndex: 0,
  explanation: "",
});

export default function InstructorQuizzesPage() {
  const push = useToastStore((state) => state.push);
  const [rows, setRows] = useState<StudioQuiz[]>(seed);
  const [tab, setTab] = useState("quizzes");
  const [bankQuery, setBankQuery] = useState("");
  const [editing, setEditing] = useState<StudioQuiz | null>(null);
  const [preview, setPreview] = useState<StudioQuiz | null>(null);

  const bank = useMemo(
    () =>
      rows.flatMap((quiz) =>
        quiz.questions.map((question) => ({ ...question, quizId: quiz.id, quizTitle: quiz.title })),
      ).filter((question) => !bankQuery.trim() || question.prompt.toLowerCase().includes(bankQuery.trim().toLowerCase())),
    [rows, bankQuery],
  );

  const openNew = () => {
    setEditing({
      id: `sq-${Date.now()}`,
      title: "Untitled quiz",
      duration: 15,
      passing: 70,
      status: "draft",
      attempts: 0,
      questions: [emptyQuestion()],
    });
  };

  const saveQuiz = () => {
    if (!editing) return;
    if (editing.title.trim().length < 3) {
      push({ tone: "warning", title: "Give the quiz a title" });
      return;
    }
    if (editing.questions.some((question) => !question.prompt.trim() || question.options.filter(Boolean).length < 2)) {
      push({ tone: "warning", title: "Finish each question", description: "A prompt and at least two options are required." });
      return;
    }
    setRows((current) => {
      const exists = current.some((quiz) => quiz.id === editing.id);
      return exists ? current.map((quiz) => (quiz.id === editing.id ? editing : quiz)) : [editing, ...current];
    });
    setEditing(null);
    push({ tone: "success", title: "Quiz saved", description: "Questions and settings are kept in this browser." });
  };

  return (
    <>
      <PageHeader
        title="Quizzes"
        description="Build assessments, keep a question bank, and preview what students will actually see."
        actions={
          <button type="button" className="btn btn-primary" onClick={openNew}>
            <Plus aria-hidden="true" /> New quiz
          </button>
        }
      />

      <Tabs
        ariaLabel="Quiz sections"
        value={tab}
        onChange={setTab}
        items={[
          { value: "quizzes", label: "My quizzes", count: rows.length },
          { value: "bank", label: "Question bank", count: rows.reduce((total, quiz) => total + quiz.questions.length, 0) },
        ]}
      />

      {tab === "quizzes" ? (
        <div className="quiz-grid" style={{ paddingTop: 18 }}>
          {rows.map((quiz) => (
            <article className="quiz-card-tile" key={quiz.id}>
              <div className="row-between">
                <StatusBadge status={quiz.status === "published" ? "published" : "draft"} />
                <span className="badge badge-neutral">{quiz.questions.length} questions</span>
              </div>
              <div>
                <h3>{quiz.title}</h3>
                <p>Design Systems That Scale · {quiz.duration} minutes · {quiz.passing}% to pass</p>
              </div>
              <div className="quiz-meta">
                <span>{quiz.attempts} attempts</span>
                <span>·</span>
                <span>Multiple choice</span>
              </div>
              <div className="quiz-card-foot">
                <div style={{ display: "flex", gap: 2 }}>
                  <button type="button" className="btn-icon btn-icon-sm" onClick={() => setPreview(quiz)} aria-label={`Preview ${quiz.title}`} title="Preview">
                    <Eye aria-hidden="true" />
                  </button>
                  <button type="button" className="btn-icon btn-icon-sm" onClick={() => setEditing({ ...quiz, questions: quiz.questions.map((question) => ({ ...question, options: [...question.options] })) })} aria-label={`Edit ${quiz.title}`} title="Edit">
                    <Pencil aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="btn-icon btn-icon-sm"
                    onClick={() => {
                      setRows((current) => [{ ...quiz, id: `sq-${Date.now()}`, title: `${quiz.title} (copy)`, status: "draft", attempts: 0 }, ...current]);
                      push({ tone: "success", title: "Quiz duplicated" });
                    }}
                    aria-label={`Duplicate ${quiz.title}`}
                    title="Duplicate"
                  >
                    <Copy aria-hidden="true" />
                  </button>
                </div>
                <button
                  type="button"
                  className="btn-icon btn-icon-sm"
                  onClick={() => {
                    setRows((current) => current.filter((item) => item.id !== quiz.id));
                    push({ tone: "info", title: "Quiz removed" });
                  }}
                  aria-label={`Delete ${quiz.title}`}
                >
                  <Trash2 aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div style={{ paddingTop: 18 }}>
          <div className="input-wrap" style={{ maxWidth: 340, marginBottom: 14 }}>
            <Search aria-hidden="true" />
            <input className="input" type="search" placeholder="Search the question bank…" value={bankQuery} onChange={(event) => setBankQuery(event.target.value)} aria-label="Search questions" />
          </div>
          <div className="card">
            <div className="card-body">
              {bank.length ? (
                bank.map((question) => (
                  <div className="list-row" key={`${question.quizId}-${question.id}`}>
                    <span className="feed-glyph" data-tone="primary"><FileQuestion aria-hidden="true" /></span>
                    <div className="grow">
                      <div className="row-title">{question.prompt}</div>
                      <div className="row-sub">{question.quizTitle} · answer: {question.options[question.correctIndex]}</div>
                    </div>
                    <button
                      type="button"
                      className="btn-icon btn-icon-sm"
                      aria-label="Edit in quiz builder"
                      onClick={() => {
                        const owner = rows.find((quiz) => quiz.id === question.quizId);
                        if (owner) setEditing({ ...owner, questions: owner.questions.map((item) => ({ ...item, options: [...item.options] })) });
                      }}
                    >
                      <Pencil aria-hidden="true" />
                    </button>
                  </div>
                ))
              ) : (
                <EmptyState icon={<FileQuestion />} title="No questions match" description="Try another phrase, or clear the search." />
              )}
            </div>
          </div>
        </div>
      )}

      <Drawer
        open={Boolean(editing)}
        onClose={() => setEditing(null)}
        title={editing ? `Edit · ${editing.title}` : "Quiz builder"}
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setEditing(null)}>
              Cancel
            </button>
            <button type="button" className="btn btn-primary" onClick={saveQuiz}>
              Save quiz
            </button>
          </>
        }
      >
        {editing ? (
          <div className="stack">
            <div className="field">
              <label className="label" htmlFor="quiz-title">Quiz title</label>
              <input id="quiz-title" className="input" value={editing.title} onChange={(event) => setEditing({ ...editing, title: event.target.value })} />
            </div>
            <div className="field-row">
              <div className="field">
                <label className="label" htmlFor="quiz-duration">Duration (minutes)</label>
                <input id="quiz-duration" className="input" type="number" value={editing.duration} onChange={(event) => setEditing({ ...editing, duration: Number(event.target.value) || 0 })} />
              </div>
              <div className="field">
                <label className="label" htmlFor="quiz-passing">Passing score (%)</label>
                <input id="quiz-passing" className="input" type="number" value={editing.passing} onChange={(event) => setEditing({ ...editing, passing: Number(event.target.value) || 0 })} />
              </div>
            </div>

            <div className="row-between">
              <span className="label" style={{ margin: 0 }}>Questions ({editing.questions.length})</span>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setEditing({ ...editing, questions: [...editing.questions, emptyQuestion()] })}>
                <Plus aria-hidden="true" /> Add question
              </button>
            </div>

            {editing.questions.map((question, questionIndex) => (
              <div className="panel stack-sm" key={question.id}>
                <div className="row-between">
                  <span style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.07em", color: "var(--ink-3)", fontWeight: 600 }}>
                    Question {questionIndex + 1} · multiple choice
                  </span>
                  <button
                    type="button"
                    className="btn-icon btn-icon-sm"
                    onClick={() => setEditing({ ...editing, questions: editing.questions.filter((item) => item.id !== question.id) })}
                    aria-label={`Delete question ${questionIndex + 1}`}
                    disabled={editing.questions.length === 1}
                  >
                    <Trash2 aria-hidden="true" />
                  </button>
                </div>
                <input
                  className="input"
                  placeholder="Question prompt"
                  value={question.prompt}
                  onChange={(event) =>
                    setEditing({
                      ...editing,
                      questions: editing.questions.map((item) => (item.id === question.id ? { ...item, prompt: event.target.value } : item)),
                    })
                  }
                  aria-label={`Prompt for question ${questionIndex + 1}`}
                />
                {question.options.map((option, optionIndex) => (
                  <div key={optionIndex} style={{ display: "flex", gap: 6, alignItems: "center" }}>
                    <input
                      type="radio"
                      name={`correct-${question.id}`}
                      checked={question.correctIndex === optionIndex}
                      onChange={() =>
                        setEditing({
                          ...editing,
                          questions: editing.questions.map((item) => (item.id === question.id ? { ...item, correctIndex: optionIndex } : item)),
                        })
                      }
                      aria-label={`Mark option ${optionIndex + 1} correct`}
                      style={{ accentColor: "var(--accent)" }}
                    />
                    <input
                      className="input"
                      style={{ height: 32, fontSize: 11 }}
                      placeholder={`Option ${String.fromCharCode(65 + optionIndex)}`}
                      value={option}
                      onChange={(event) =>
                        setEditing({
                          ...editing,
                          questions: editing.questions.map((item) =>
                            item.id === question.id
                              ? { ...item, options: item.options.map((entry, index) => (index === optionIndex ? event.target.value : entry)) }
                              : item,
                          ),
                        })
                      }
                      aria-label={`Option ${optionIndex + 1}`}
                    />
                  </div>
                ))}
                <textarea
                  className="textarea"
                  style={{ minHeight: 58, fontSize: 11 }}
                  placeholder="Explanation shown after submission…"
                  value={question.explanation}
                  onChange={(event) =>
                    setEditing({
                      ...editing,
                      questions: editing.questions.map((item) => (item.id === question.id ? { ...item, explanation: event.target.value } : item)),
                    })
                  }
                  aria-label={`Explanation for question ${questionIndex + 1}`}
                />
              </div>
            ))}
          </div>
        ) : null}
      </Drawer>

      <Modal
        open={Boolean(preview)}
        onClose={() => setPreview(null)}
        title={preview?.title ?? "Quiz preview"}
        description={preview ? `${preview.questions.length} questions · ${preview.duration} min · ${preview.passing}% to pass` : undefined}
        size={620}
        footer={
          <button type="button" className="btn btn-secondary" onClick={() => setPreview(null)}>
            Close preview
          </button>
        }
      >
        {preview ? (
          <div className="stack">
            {preview.questions.map((question, index) => (
              <div key={question.id} className="panel">
                <p style={{ fontSize: 12, fontWeight: 600, color: "var(--ink)" }}>
                  {index + 1}. {question.prompt || "Untitled question"}
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: 4, marginTop: 8 }}>
                  {question.options.map((option, optionIndex) => (
                    <span
                      key={optionIndex}
                      style={{
                        fontSize: 11,
                        padding: "5px 8px",
                        borderRadius: 5,
                        color: optionIndex === question.correctIndex ? "var(--success)" : "var(--ink-2)",
                        background: optionIndex === question.correctIndex ? "var(--success-soft)" : "var(--surface-2)",
                        display: "flex",
                        gap: 6,
                      }}
                    >
                      <strong style={{ fontVariant: "tabular-nums" }}>{String.fromCharCode(65 + optionIndex)}</strong>
                      {option || "Empty option"}
                      {optionIndex === question.correctIndex ? <span style={{ marginLeft: "auto", fontSize: 9 }}>correct</span> : null}
                    </span>
                  ))}
                </div>
                {question.explanation ? (
                  <p style={{ fontSize: 10, color: "var(--ink-3)", marginTop: 8, lineHeight: 1.5 }}>{question.explanation}</p>
                ) : null}
              </div>
            ))}
          </div>
        ) : null}
      </Modal>
    </>
  );
}
