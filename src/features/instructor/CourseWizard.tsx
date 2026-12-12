"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Check,
  CheckCircle2,
  FileText,
  GripVertical,
  Info,
  Plus,
  Trash2,
  UploadCloud,
  X,
} from "lucide-react";
import type { CourseLevel, LessonType } from "@/types";
import { categories } from "@/data/categories";
import { courses } from "@/data/courses";
import { useToastStore } from "@/store/useToastStore";
import { CourseCover } from "@/components/courses/CourseCover";
import { formatCurrency, PKR_PER_USD } from "@/lib/utils";

interface WizardLesson {
  id: string;
  title: string;
  type: LessonType;
  duration: string;
}
interface WizardModule {
  id: string;
  title: string;
  lessons: WizardLesson[];
}
interface WizardState {
  title: string;
  subtitle: string;
  category: string;
  level: CourseLevel;
  description: string;
  cover: number;
  coverFile: string;
  promoVideo: string;
  objectives: string[];
  requirements: string[];
  modules: WizardModule[];
  price: string;
  free: boolean;
  certificate: boolean;
  includesResources: boolean;
  visibility: "public" | "unlisted" | "private";
  release: "immediate" | "scheduled";
  announce: boolean;
  confirm: boolean;
}

const STEPS = [
  { label: "Course information", hint: "Title, subject, and the promise." },
  { label: "Thumbnail & media", hint: "The cover and the trailer." },
  { label: "Learning objectives", hint: "What changes for the student." },
  { label: "Curriculum", hint: "Modules and lessons." },
  { label: "Pricing & access", hint: "What it costs, what it includes." },
  { label: "Course preview", hint: "Read it the way a student would." },
  { label: "Publish settings", hint: "Who sees it, and when." },
];

const initial: WizardState = {
  title: "",
  subtitle: "",
  category: "Design",
  level: "Beginner",
  description: "",
  cover: 1,
  coverFile: "",
  promoVideo: "",
  objectives: [],
  requirements: [],
  modules: [
    {
      id: "m1",
      title: "Introduction",
      lessons: [{ id: "l1", title: "Welcome to the course", type: "video", duration: "05:00" }],
    },
  ],
  price: "79",
  free: false,
  certificate: true,
  includesResources: true,
  visibility: "public",
  release: "immediate",
  announce: true,
  confirm: false,
};

const lessonTypes: LessonType[] = ["video", "reading", "quiz", "assignment", "live"];
const coverAccents = ["#235C46", "#6F8F6E", "#8F6418", "#5B7D96", "#AC3F3A"];

export function CourseWizard() {
  const push = useToastStore((state) => state.push);
  const [step, setStep] = useState(0);
  const [state, setState] = useState<WizardState>(initial);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [objectiveDraft, setObjectiveDraft] = useState("");
  const [requirementDraft, setRequirementDraft] = useState("");
  const [published, setPublished] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("eduvance-course-draft");
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<WizardState>;
        setState((current) => ({ ...current, ...parsed }));
      }
    } catch {
      // start fresh
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem("eduvance-course-draft", JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [state, loaded]);

  const set = <K extends keyof WizardState>(key: K, value: WizardState[K]) =>
    setState((current) => ({ ...current, [key]: value }));

  const previewCourse = useMemo(
    () => ({
      ...courses[0],
      title: state.title || "Your course title",
      subtitle: state.subtitle || "A one-line promise appears here.",
      category: state.category,
      level: state.level,
      price: state.free ? 0 : Number(state.price) || 0,
      cover: state.cover,
      accent: coverAccents[state.cover % coverAccents.length],
      description: state.description,
    }),
    [state],
  );

  const totalLessons = state.modules.reduce((total, module) => total + module.lessons.length, 0);

  const validate = (current: number): string | null => {
    if (current === 0) {
      if (state.title.trim().length < 6) return "Give the course a title of at least 6 characters.";
      if (!state.subtitle.trim()) return "Add a one-line subtitle.";
      if (state.description.trim().length < 30) return "Write a description of at least 30 characters.";
    }
    if (current === 2 && state.objectives.length === 0) return "Add at least one learning objective.";
    if (current === 3) {
      if (!state.modules.length) return "Add at least one module.";
      if (state.modules.some((module) => !module.title.trim() || module.lessons.length === 0))
        return "Every module needs a title and at least one lesson.";
    }
    if (current === 4 && !state.free && !(Number(state.price) > 0)) return "Set a price, or mark the course free.";
    if (current === 6 && !state.confirm) return "Confirm the publishing details to finish.";
    return null;
  };

  const next = () => {
    const message = validate(step);
    if (message) {
      setError(message);
      return;
    }
    setError(null);
    setStep((value) => Math.min(STEPS.length - 1, value + 1));
  };

  if (published) {
    return (
      <div className="wizard-main" style={{ maxWidth: 720, marginInline: "auto", textAlign: "center", paddingBlock: 56 }}>
        <span className="success-glyph" style={{ width: 56, height: 56, display: "grid", placeItems: "center", margin: "0 auto 16px", borderRadius: "50%", background: "var(--success-soft)", color: "var(--success)" }}>
          <CheckCircle2 size={26} aria-hidden="true" />
        </span>
        <h2 style={{ fontSize: "var(--text-2xl)" }}>Course submitted.</h2>
        <p style={{ fontSize: 13, color: "var(--ink-2)", marginTop: 6, maxWidth: "48ch", marginInline: "auto", lineHeight: 1.6 }}>
          “{state.title}” is complete as a demo flow. In production it would appear in your studio as
          a draft pending review. Nothing was sent to a server.
        </p>
        <div className="summary-strip" style={{ gridTemplateColumns: "repeat(3, 1fr)", margin: "24px 0", textAlign: "left" }}>
          <div>
            <span>Modules</span>
            <strong>{state.modules.length}</strong>
          </div>
          <div>
            <span>Lessons</span>
            <strong>{totalLessons}</strong>
          </div>
          <div>
            <span>Price</span>
            <strong>{state.free ? "Free" : formatCurrency(Number(state.price) || 0)}</strong>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}>
          <Link className="btn btn-primary" href="/instructor/courses">
            Back to my courses
          </Link>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              setState(initial);
              setStep(0);
              setPublished(false);
              try {
                localStorage.removeItem("eduvance-course-draft");
              } catch {
                // ignore
              }
            }}
          >
            Create another
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="wizard-shell">
      <aside className="wizard-steps" aria-label="Course creation steps">
        {STEPS.map((item, index) => (
          <button
            key={item.label}
            type="button"
            className={`wizard-step${index === step ? " is-active" : ""}${index < step ? " is-done" : ""}`}
            onClick={() => {
              if (index <= step) {
                setStep(index);
                setError(null);
              }
            }}
            aria-current={index === step ? "step" : undefined}
          >
            <span className="w-index" aria-hidden="true">
              {index < step ? <Check size={11} /> : index + 1}
            </span>
            <span>{item.label}</span>
          </button>
        ))}
        <div className="panel" style={{ marginTop: 14, fontSize: 10, color: "var(--ink-3)", lineHeight: 1.5 }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 4, color: "var(--success)" }}>
            <Check size={11} aria-hidden="true" /> Draft saved locally
          </span>
          <p style={{ marginTop: 4 }}>Progress is kept in this browser. Clearing site data removes it.</p>
        </div>
      </aside>

      <div className="wizard-main">
        <div className="wizard-head">
          <span className="step-count">
            Step {step + 1} of {STEPS.length}
          </span>
          <h2>{STEPS[step].label}</h2>
          <p>{STEPS[step].hint}</p>
        </div>

        {error ? (
          <div className="inline-alert" data-tone="warning" style={{ marginBottom: 16 }} role="alert">
            <Info aria-hidden="true" />
            <span>{error}</span>
          </div>
        ) : null}

        {step === 0 ? (
          <div className="stack">
            <div className="field">
              <label className="label" htmlFor="wz-title">Course title</label>
              <input id="wz-title" className="input" placeholder="e.g. Design Systems That Scale" value={state.title} onChange={(event) => set("title", event.target.value)} />
              <p className="hint">A specific promise beats a clever title.</p>
            </div>
            <div className="field">
              <label className="label" htmlFor="wz-subtitle">Subtitle</label>
              <input id="wz-subtitle" className="input" placeholder="One sentence on what changes for the student." value={state.subtitle} onChange={(event) => set("subtitle", event.target.value)} />
            </div>
            <div className="field-row">
              <div className="field">
                <label className="label" htmlFor="wz-category">Discipline</label>
                <select id="wz-category" className="select" value={state.category} onChange={(event) => set("category", event.target.value)}>
                  {categories.map((category) => (
                    <option key={category.id} value={category.name}>{category.name}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label className="label" htmlFor="wz-level">Level</label>
                <select id="wz-level" className="select" value={state.level} onChange={(event) => set("level", event.target.value as CourseLevel)}>
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
              </div>
            </div>
            <div className="field">
              <label className="label" htmlFor="wz-description">Description</label>
              <textarea id="wz-description" className="textarea" style={{ minHeight: 130 }} placeholder="What is this course about, who is it for, and what will they be able to do afterwards?" value={state.description} onChange={(event) => set("description", event.target.value)} />
              <p className="hint">{state.description.length} characters · aim for 200–600.</p>
            </div>
          </div>
        ) : null}

        {step === 1 ? (
          <div className="stack">
            <div className="field">
              <span className="label">Cover composition</span>
              <div className="media-picker" role="group" aria-label="Choose a cover composition">
                {[0, 1, 2, 3, 4].map((index) => (
                  <button key={index} type="button" className="media-choice" aria-pressed={state.cover === index} onClick={() => set("cover", index)} aria-label={`Cover option ${index + 1}`}>
                    <CourseCover course={{ ...previewCourse, cover: index, accent: coverAccents[index] }} />
                    {state.cover === index ? (
                      <span className="media-check" aria-hidden="true"><Check size={10} /></span>
                    ) : null}
                  </button>
                ))}
              </div>
              <p className="hint">Covers are generated typographically in this demo, so the course remains legible without photography.</p>
            </div>

            <div className="field">
              <span className="label">Thumbnail upload</span>
              {state.coverFile ? (
                <div className="file-row">
                  <FileText size={15} aria-hidden="true" />
                  <span className="file-name">{state.coverFile}</span>
                  <button type="button" className="btn-icon btn-icon-sm" onClick={() => set("coverFile", "")} aria-label="Remove thumbnail">
                    <X aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <label className="dropzone" htmlFor="cover-upload">
                  <UploadCloud aria-hidden="true" />
                  <span className="dropzone-title">Drop a thumbnail, or click to choose</span>
                  <span className="dropzone-hint">JPG, PNG, or WebP · 1280×720 or larger · up to 4 MB</span>
                  <input id="cover-upload" type="file" accept="image/*" className="sr-only" onChange={(event) => set("coverFile", event.target.files?.[0]?.name ?? "")} />
                </label>
              )}
            </div>

            <div className="field">
              <label className="label" htmlFor="wz-promo">Promotional video <span className="optional">(optional)</span></label>
              <input id="wz-promo" className="input" placeholder="https://video.example.com/trailer" value={state.promoVideo} onChange={(event) => set("promoVideo", event.target.value)} />
              <p className="hint">A 60–90 second introduction works best. Video hosting is not connected in this demo.</p>
            </div>
          </div>
        ) : null}

        {step === 2 ? (
          <div className="stack">
            <div className="field">
              <label className="label" htmlFor="wz-objective">Learning objectives</label>
              <div style={{ display: "flex", gap: 8 }}>
                <input
                  id="wz-objective"
                  className="input"
                  placeholder="Students will be able to…"
                  value={objectiveDraft}
                  onChange={(event) => setObjectiveDraft(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      event.preventDefault();
                      if (objectiveDraft.trim()) {
                        set("objectives", [...state.objectives, objectiveDraft.trim()]);
                        setObjectiveDraft("");
                      }
                    }
                  }}
                />
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    if (!objectiveDraft.trim()) return;
                    set("objectives", [...state.objectives, objectiveDraft.trim()]);
                    setObjectiveDraft("");
                  }}
                >
                  <Plus aria-hidden="true" /> Add
                </button>
              </div>
              <div style={{ marginTop: 8 }}>
                {state.objectives.map((objective, index) => (
                  <div className="objective-row" key={`${objective}-${index}`}>
                    <CheckCircle2 size={13} style={{ color: "var(--success)", flex: "none" }} aria-hidden="true" />
                    <span>{objective}</span>
                    <button type="button" className="btn-icon btn-icon-sm" onClick={() => set("objectives", state.objectives.filter((_, i) => i !== index))} aria-label={`Remove objective ${index + 1}`}>
                      <Trash2 aria-hidden="true" />
                    </button>
                  </div>
                ))}
                {state.objectives.length === 0 ? (
                  <p style={{ fontSize: 11, color: "var(--ink-3)", paddingBlock: 8 }}>At least one objective is required. Write it as something the student can do.</p>
                ) : null}
              </div>
            </div>

            <div className="field">
              <label className="label" htmlFor="wz-requirement">Requirements or prerequisites</label>
              <div style={{ display: "flex", gap: 8 }}>
                <input id="wz-requirement" className="input" placeholder="e.g. Comfort with Figma" value={requirementDraft} onChange={(event) => setRequirementDraft(event.target.value)} />
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    if (!requirementDraft.trim()) return;
                    set("requirements", [...state.requirements, requirementDraft.trim()]);
                    setRequirementDraft("");
                  }}
                >
                  Add
                </button>
              </div>
              <div style={{ marginTop: 8 }}>
                {state.requirements.map((requirement, index) => (
                  <div className="objective-row" key={`${requirement}-${index}`}>
                    <span style={{ width: 4, height: 4, borderRadius: "50%", background: "var(--ink-3)", flex: "none" }} />
                    <span>{requirement}</span>
                    <button type="button" className="btn-icon btn-icon-sm" onClick={() => set("requirements", state.requirements.filter((_, i) => i !== index))} aria-label={`Remove requirement ${index + 1}`}>
                      <Trash2 aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : null}

        {step === 3 ? (
          <div className="stack">
            <div className="row-between">
              <p style={{ fontSize: 12, color: "var(--ink-2)" }}>
                {state.modules.length} modules · {totalLessons} lessons
              </p>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() =>
                  set("modules", [
                    ...state.modules,
                    { id: `m-${Date.now()}`, title: `Module ${state.modules.length + 1}`, lessons: [{ id: `l-${Date.now()}`, title: "New lesson", type: "video", duration: "05:00" }] },
                  ])
                }
              >
                <Plus aria-hidden="true" /> Add module
              </button>
            </div>

            <div className="curriculum-editor">
              {state.modules.map((module, moduleIndex) => (
                <div className="editor-module" key={module.id}>
                  <div className="editor-module-head">
                    <GripVertical size={13} className="drag-handle" aria-hidden="true" />
                    <input
                      className="input"
                      style={{ height: 28, fontSize: 11, flex: 1, background: "transparent", border: "1px solid transparent" }}
                      value={module.title}
                      onChange={(event) =>
                        set("modules", state.modules.map((item) => (item.id === module.id ? { ...item, title: event.target.value } : item)))
                      }
                      aria-label={`Module ${moduleIndex + 1} title`}
                    />
                    <button
                      type="button"
                      className="btn-icon btn-icon-sm"
                      onClick={() => set("modules", state.modules.filter((item) => item.id !== module.id))}
                      aria-label={`Remove ${module.title}`}
                    >
                      <Trash2 aria-hidden="true" />
                    </button>
                  </div>
                  <div className="editor-lessons">
                    {module.lessons.map((lesson) => (
                      <div className="editor-lesson" key={lesson.id}>
                        <span className="type-dot" aria-hidden="true" />
                        <input
                          className="input"
                          style={{ height: 24, fontSize: 11, flex: 1, background: "transparent", border: "1px solid transparent", padding: "0 4px" }}
                          value={lesson.title}
                          onChange={(event) =>
                            set(
                              "modules",
                              state.modules.map((item) =>
                                item.id === module.id
                                  ? { ...item, lessons: item.lessons.map((entry) => (entry.id === lesson.id ? { ...entry, title: event.target.value } : entry)) }
                                  : item,
                              ),
                            )
                          }
                          aria-label="Lesson title"
                        />
                        <select
                          className="select"
                          style={{ height: 24, width: 94, fontSize: 10, padding: "0 22px 0 6px", backgroundPosition: "right 6px center" }}
                          value={lesson.type}
                          onChange={(event) =>
                            set(
                              "modules",
                              state.modules.map((item) =>
                                item.id === module.id
                                  ? { ...item, lessons: item.lessons.map((entry) => (entry.id === lesson.id ? { ...entry, type: event.target.value as LessonType } : entry)) }
                                  : item,
                              ),
                            )
                          }
                          aria-label="Lesson type"
                        >
                          {lessonTypes.map((type) => (
                            <option key={type} value={type}>{type}</option>
                          ))}
                        </select>
                        <button
                          type="button"
                          className="btn-icon btn-icon-sm"
                          onClick={() =>
                            set(
                              "modules",
                              state.modules.map((item) =>
                                item.id === module.id ? { ...item, lessons: item.lessons.filter((entry) => entry.id !== lesson.id) } : item,
                              ),
                            )
                          }
                          aria-label="Remove lesson"
                        >
                          <X aria-hidden="true" />
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      className="editor-add"
                      onClick={() =>
                        set(
                          "modules",
                          state.modules.map((item) =>
                            item.id === module.id
                              ? { ...item, lessons: [...item.lessons, { id: `l-${Date.now()}`, title: "New lesson", type: "video", duration: "05:00" }] }
                              : item,
                          ),
                        )
                      }
                    >
                      <Plus size={11} aria-hidden="true" /> Add lesson
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {step === 4 ? (
          <div className="stack">
            <div className="field-row">
              <div className="field">
                <label className="label" htmlFor="wz-price">Price (PKR)</label>
                <input id="wz-price" className="input" type="number" min={0} value={Math.round(Number(state.price || 0) * PKR_PER_USD)} disabled={state.free} onChange={(event) => set("price", String(Number(event.target.value) / PKR_PER_USD))} />
              </div>
              <div className="field">
                <span className="label">Access</span>
                <label className="check" style={{ height: 42, alignItems: "center" }}>
                  <input type="checkbox" checked={state.free} onChange={(event) => set("free", event.target.checked)} />
                  Offer this course for free
                </label>
              </div>
            </div>

            <div className="field">
              <span className="label">Included with the course</span>
              <label className="check" style={{ paddingBlock: 5 }}>
                <input type="checkbox" checked={state.certificate} onChange={(event) => set("certificate", event.target.checked)} />
                Certificate of completion
              </label>
              <label className="check" style={{ paddingBlock: 5 }}>
                <input type="checkbox" checked={state.includesResources} onChange={(event) => set("includesResources", event.target.checked)} />
                Downloadable resources and worksheets
              </label>
              <label className="check" style={{ paddingBlock: 5 }}>
                <input type="checkbox" checked disabled />
                Lifetime access to updates
              </label>
            </div>

            <div className="panel">
              <p style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.07em", color: "var(--ink-3)", fontWeight: 600 }}>
                Revenue estimate
              </p>
              <p style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 800, letterSpacing: "-0.03em", marginTop: 4 }}>
                {formatCurrency(Math.round((state.free ? 0 : Number(state.price) || 0) * 100 * 0.8))}
              </p>
              <p style={{ fontSize: 11, color: "var(--ink-2)", marginTop: 2 }}>
                Your 80% share on 100 enrollments. Payouts are monthly on the 15th.
              </p>
            </div>
          </div>
        ) : null}

        {step === 5 ? (
          <div className="stack">
            <p style={{ fontSize: 12, color: "var(--ink-2)" }}>This is the student-facing summary. Nothing is live yet.</p>
            <div className="course-card" style={{ maxWidth: 520 }}>
              <CourseCover course={previewCourse} />
              <div className="course-card-body">
                <div className="course-card-top">
                  <span className="badge badge-primary">{state.category}</span>
                  <span className="badge badge-neutral">{state.level}</span>
                </div>
                <h3 className="course-card-title">{state.title || "Your course title"}</h3>
                <p className="course-card-sub">{state.subtitle || "Your subtitle appears here."}</p>
                <div className="course-card-meta">
                  <span>{state.modules.length} modules</span>
                  <span>{totalLessons} lessons</span>
                  <span>{state.objectives.length} objectives</span>
                </div>
                <div className="course-card-foot">
                  <span className={`course-price${state.free ? " is-free" : ""}`}>
                    {state.free ? "Free" : formatCurrency(Number(state.price) || 0)}
                  </span>
                  <span className="badge badge-outline">Draft preview</span>
                </div>
              </div>
            </div>

            <div>
              <h3 style={{ fontSize: 13, marginBottom: 6 }}>What students will learn</h3>
              <div className="objectives-grid">
                {state.objectives.map((objective) => (
                  <div className="objective" key={objective}>
                    <CheckCircle2 aria-hidden="true" /> {objective}
                  </div>
                ))}
                {state.objectives.length === 0 ? <p style={{ fontSize: 11, color: "var(--ink-3)" }}>No objectives yet.</p> : null}
              </div>
            </div>

            <div>
              <h3 style={{ fontSize: 13, marginBottom: 6 }}>Curriculum</h3>
              {state.modules.map((module, index) => (
                <div className="list-row" key={module.id}>
                  <span className="module-index">{index + 1}</span>
                  <div className="grow">
                    <div className="row-title">{module.title}</div>
                    <div className="row-sub">{module.lessons.length} lessons</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {step === 6 ? (
          <div className="stack">
            <div className="field">
              <span className="label">Visibility</span>
              {(
                [
                  ["public", "Public", "Listed in the catalogue and search."],
                  ["unlisted", "Unlisted", "Only people with the link can enroll."],
                  ["private", "Private", "Invitation only. Drafts are private by default."],
                ] as const
              ).map(([value, label, description]) => (
                <label className="check" key={value} style={{ paddingBlock: 6 }}>
                  <input type="radio" name="visibility" checked={state.visibility === value} onChange={() => set("visibility", value)} />
                  <span>
                    <strong style={{ color: "var(--ink)", fontWeight: 500 }}>{label}</strong> · {description}
                  </span>
                </label>
              ))}
            </div>

            <div className="field">
              <label className="label" htmlFor="wz-release">Release</label>
              <select id="wz-release" className="select" value={state.release} onChange={(event) => set("release", event.target.value as "immediate" | "scheduled")}>
                <option value="immediate">Publish immediately after review</option>
                <option value="scheduled">Schedule for a later date</option>
              </select>
            </div>

            <div className="field">
              <label className="label" htmlFor="wz-announce">Announcement to students</label>
              <textarea id="wz-announce" className="textarea" style={{ minHeight: 90 }} placeholder="What should enrolled students know?" value={state.announce ? "A new course is opening for enrollment. I will be hosting a live introduction next week." : ""} onChange={(event) => set("announce", event.target.value.length > 0)} />
              <label className="check" style={{ marginTop: 4 }}>
                <input type="checkbox" checked={state.announce} onChange={(event) => set("announce", event.target.checked)} />
                Email enrolled students when the course is published
              </label>
            </div>

            <div className="panel" style={{ fontSize: 11, color: "var(--ink-2)", lineHeight: 1.6 }}>
              <strong style={{ display: "block", color: "var(--ink)", marginBottom: 3 }}>Before you publish</strong>
              Courses are reviewed for content quality, clear pricing, and complete descriptions. Review
              usually takes under two business days. You can keep editing while it is pending.
            </div>

            <label className="check">
              <input type="checkbox" checked={state.confirm} onChange={(event) => set("confirm", event.target.checked)} />
              I have reviewed the content, pricing, and visibility settings, and I own or have licensed the materials.
            </label>
          </div>
        ) : null}

        <div className="wizard-foot">
          <button type="button" className="btn btn-ghost" onClick={() => setStep((value) => Math.max(0, value - 1))} disabled={step === 0}>
            <ArrowLeft aria-hidden="true" /> Back
          </button>
          <div className="wizard-progress" aria-hidden="true">
            <span>
              {step + 1} / {STEPS.length}
            </span>
            <div className="progress">
              <div className="progress-bar" style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
            </div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => push({ tone: "success", title: "Draft saved", description: "Kept in this browser." })}
            >
              Save draft
            </button>
            {step < STEPS.length - 1 ? (
              <button type="button" className="btn btn-primary" onClick={next}>
                Continue <ArrowRight aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  const message = validate(6);
                  if (message) {
                    setError(message);
                    return;
                  }
                  setError(null);
                  setPublished(true);
                  push({ tone: "success", title: "Course submitted · demo", description: state.title });
                  try {
                    localStorage.removeItem("eduvance-course-draft");
                  } catch {
                    // ignore
                  }
                }}
              >
                <CheckCircle2 aria-hidden="true" /> Publish course
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
