"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  CheckCircle2,
  FileText,
  GripVertical,
  Play,
  Plus,
  Save,
  Send,
  Trash2,
  UploadCloud,
  X,
} from "lucide-react";
import type { Course, CourseModule, LessonType } from "@/types";
import { useToastStore } from "@/store/useToastStore";
import { Tabs } from "@/components/ui/Tabs";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { CourseCover } from "@/components/courses/CourseCover";
import { Modal } from "@/components/ui/Overlays";
import { formatCurrency, PKR_PER_USD } from "@/lib/utils";

type DragState =
  | { type: "module"; id: string }
  | { type: "lesson"; moduleId: string; id: string }
  | null;

interface Resource {
  id: string;
  name: string;
  size: string;
}

const lessonTypes: LessonType[] = ["video", "reading", "quiz", "assignment", "live"];

export function CourseEditor({ course }: { course: Course }) {
  const push = useToastStore((state) => state.push);
  const [modules, setModules] = useState<CourseModule[]>(() =>
    course.modules.map((module) => ({ ...module, lessons: module.lessons.map((lesson) => ({ ...lesson })) })),
  );
  const [tab, setTab] = useState("curriculum");
  const [drag, setDrag] = useState<DragState>(null);
  const [over, setOver] = useState<string | null>(null);
  const [saveState, setSaveState] = useState<"saved" | "dirty" | "saving">("saved");
  const [previewLesson, setPreviewLesson] = useState<{ title: string; type: string; duration: string } | null>(null);
  const [resources, setResources] = useState<Resource[]>([
    { id: "res-1", name: "Token worksheet.pdf", size: "820 KB" },
    { id: "res-2", name: "Audit checklist.md", size: "14 KB" },
    { id: "res-3", name: "Lesson slides.zip", size: "18.6 MB" },
  ]);
  const [overview, setOverview] = useState({
    description: course.description,
    level: course.level,
    category: course.category,
    objectives: [...course.objectives],
    objectiveDraft: "",
  });
  const [settings, setSettings] = useState({
    price: String(course.price),
    status: course.status,
    certificate: true,
    visibility: "public",
  });

  const totalLessons = modules.reduce((total, module) => total + module.lessons.length, 0);
  const markDirty = () => setSaveState("dirty");

  const save = async (title = "Course saved") => {
    setSaveState("saving");
    await new Promise((resolve) => setTimeout(resolve, 550));
    setSaveState("saved");
    push({ tone: "success", title, description: course.title });
  };

  const reorderModule = (from: number, to: number) => {
    if (to < 0 || to >= modules.length || from === to) return;
    const next = [...modules];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    setModules(next);
    markDirty();
  };

  const reorderLesson = (moduleIndex: number, from: number, to: number) => {
    const next = modules.map((module) => ({ ...module, lessons: [...module.lessons] }));
    const lessons = next[moduleIndex].lessons;
    if (to < 0 || to >= lessons.length || from === to) return;
    const [moved] = lessons.splice(from, 1);
    lessons.splice(to, 0, moved);
    setModules(next);
    markDirty();
  };

  const dropModule = (targetId: string) => {
    if (!drag || drag.type !== "module") return;
    const from = modules.findIndex((module) => module.id === drag.id);
    const to = modules.findIndex((module) => module.id === targetId);
    if (from >= 0 && to >= 0) reorderModule(from, to);
    setDrag(null);
    setOver(null);
  };

  const dropLesson = (targetModuleId: string, targetLessonId: string) => {
    if (!drag || drag.type !== "lesson") return;
    const sourceModule = modules.find((module) => module.id === drag.moduleId);
    const lesson = sourceModule?.lessons.find((item) => item.id === drag.id);
    if (!sourceModule || !lesson) return;
    const next = modules.map((module) => ({
      ...module,
      lessons: module.id === drag.moduleId ? module.lessons.filter((item) => item.id !== drag.id) : [...module.lessons],
    }));
    const targetModule = next.find((module) => module.id === targetModuleId);
    if (!targetModule) return;
    const targetIndex = targetModule.lessons.findIndex((item) => item.id === targetLessonId);
    targetModule.lessons.splice(targetIndex < 0 ? targetModule.lessons.length : targetIndex, 0, lesson);
    setModules(next);
    setDrag(null);
    setOver(null);
    markDirty();
  };

  return (
    <>
      <div className="editor-head">
        <div style={{ display: "flex", gap: 14, alignItems: "center", minWidth: 0 }}>
          <div style={{ width: 118, flex: "none" }}>
            <CourseCover course={course} />
          </div>
          <div style={{ minWidth: 0 }}>
            <Link href="/instructor/courses" className="section-link" style={{ marginBottom: 5 }}>
              <ArrowLeft size={12} aria-hidden="true" /> My courses
            </Link>
            <h1 className="page-title" style={{ marginTop: 5 }}>{course.title}</h1>
            <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", marginTop: 6 }}>
              <StatusBadge status={settings.status} />
              <span style={{ fontSize: 11, color: "var(--ink-3)" }}>
                {modules.length} modules · {totalLessons} lessons
              </span>
              <span className="badge badge-outline">{course.id.replace("crs-", "EDU-")}</span>
            </div>
          </div>
        </div>
        <div className="page-actions">
          <Link className="btn btn-secondary" href={`/courses/${course.slug}`}>
            Preview
          </Link>
          <button type="button" className="btn btn-secondary" onClick={() => save()} disabled={saveState === "saving"}>
            {saveState === "saving" ? <span className="btn-spinner" aria-hidden="true" /> : <Save aria-hidden="true" />}
            {saveState === "dirty" ? "Save changes" : saveState === "saving" ? "Saving…" : "Saved"}
          </button>
          <button type="button" className="btn btn-primary" onClick={() => save("Course published")}>
            <Send aria-hidden="true" /> Publish
          </button>
        </div>
      </div>

      {saveState === "dirty" ? (
        <div className="inline-alert" data-tone="warning" style={{ marginBottom: 14 }}>
          <span>You have unsaved changes. The demo keeps them in this page only until you save.</span>
        </div>
      ) : null}

      <Tabs
        ariaLabel="Course editor sections"
        value={tab}
        onChange={setTab}
        items={[
          { value: "curriculum", label: "Curriculum", count: totalLessons },
          { value: "overview", label: "Overview" },
          { value: "resources", label: "Resources", count: resources.length },
          { value: "settings", label: "Settings" },
        ]}
      />

      <div className="editor-body">
        {tab === "curriculum" ? (
          <>
            <div className="row-between" style={{ marginBottom: 14 }}>
              <div>
                <p style={{ fontSize: 13, fontWeight: 600 }}>Course curriculum</p>
                <p style={{ fontSize: 11, color: "var(--ink-3)" }}>
                  Drag the handle to reorder, or use the arrow buttons. Changes are local until saved.
                </p>
              </div>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  setModules((current) => [
                    ...current,
                    {
                      id: `m-${Date.now()}`,
                      title: `Module ${current.length + 1}`,
                      summary: "",
                      lessons: [{ id: `l-${Date.now()}`, title: "New lesson", type: "video", duration: "05:00" }],
                    },
                  ]);
                  markDirty();
                }}
              >
                <Plus aria-hidden="true" /> Add module
              </button>
            </div>

            <div className="curriculum-editor">
              {modules.map((module, moduleIndex) => (
                <div
                  key={module.id}
                  className={`editor-module${drag?.type === "module" && drag.id === module.id ? " is-dragging" : ""}${over === module.id ? " is-over" : ""}`}
                  onDragOver={(event) => {
                    event.preventDefault();
                    setOver(module.id);
                  }}
                  onDragLeave={() => setOver(null)}
                  onDrop={() => dropModule(module.id)}
                >
                  <div className="editor-module-head">
                    <span
                      className="drag-handle"
                      draggable
                      onDragStart={() => setDrag({ type: "module", id: module.id })}
                      onDragEnd={() => { setDrag(null); setOver(null); }}
                      role="button"
                      tabIndex={0}
                      aria-label={`Drag ${module.title}`}
                    >
                      <GripVertical size={13} aria-hidden="true" />
                    </span>
                    <span className="module-index" aria-hidden="true">{moduleIndex + 1}</span>
                    <input
                      className="input"
                      style={{ height: 28, fontSize: 12, flex: 1, background: "transparent", borderColor: "transparent", fontWeight: 600 }}
                      value={module.title}
                      onChange={(event) => {
                        setModules((current) => current.map((item) => (item.id === module.id ? { ...item, title: event.target.value } : item)));
                        markDirty();
                      }}
                      aria-label={`Module ${moduleIndex + 1} title`}
                    />
                    <span style={{ fontSize: 10, color: "var(--ink-3)", flex: "none" }}>{module.lessons.length} lessons</span>
                    <button type="button" className="btn-icon btn-icon-sm" onClick={() => reorderModule(moduleIndex, moduleIndex - 1)} disabled={moduleIndex === 0} aria-label="Move module up">
                      <ArrowUp aria-hidden="true" />
                    </button>
                    <button type="button" className="btn-icon btn-icon-sm" onClick={() => reorderModule(moduleIndex, moduleIndex + 1)} disabled={moduleIndex === modules.length - 1} aria-label="Move module down">
                      <ArrowDown aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="btn-icon btn-icon-sm"
                      onClick={() => {
                        setModules((current) => current.filter((item) => item.id !== module.id));
                        markDirty();
                      }}
                      aria-label={`Delete ${module.title}`}
                    >
                      <Trash2 aria-hidden="true" />
                    </button>
                  </div>
                  <div className="editor-lessons">
                    {module.lessons.map((lesson, lessonIndex) => (
                      <div
                        key={lesson.id}
                        className={`editor-lesson${drag?.type === "lesson" && drag.id === lesson.id ? " is-dragging" : ""}${over === lesson.id ? " is-over" : ""}`}
                        onDragOver={(event) => {
                          event.preventDefault();
                          event.stopPropagation();
                          setOver(lesson.id);
                        }}
                        onDragLeave={() => setOver(null)}
                        onDrop={(event) => {
                          event.stopPropagation();
                          dropLesson(module.id, lesson.id);
                        }}
                      >
                        <span
                          className="drag-handle"
                          draggable
                          onDragStart={() => setDrag({ type: "lesson", moduleId: module.id, id: lesson.id })}
                          onDragEnd={() => { setDrag(null); setOver(null); }}
                          role="button"
                          tabIndex={0}
                          aria-label={`Drag ${lesson.title}`}
                        >
                          <GripVertical size={12} aria-hidden="true" />
                        </span>
                        <span className="type-dot" aria-hidden="true" />
                        <button type="button" className="editor-lesson-title" style={{ textAlign: "left" }} onClick={() => setPreviewLesson(lesson)}>
                          {lesson.title}
                        </button>
                        <select
                          className="select"
                          style={{ height: 24, width: 92, fontSize: 10, padding: "0 20px 0 6px", backgroundPosition: "right 5px center", flex: "none" }}
                          value={lesson.type}
                          onChange={(event) => {
                            setModules((current) =>
                              current.map((item) =>
                                item.id === module.id
                                  ? { ...item, lessons: item.lessons.map((entry) => (entry.id === lesson.id ? { ...entry, type: event.target.value as LessonType } : entry)) }
                                  : item,
                              ),
                            );
                            markDirty();
                          }}
                          aria-label={`Type for ${lesson.title}`}
                        >
                          {lessonTypes.map((type) => (
                            <option key={type} value={type}>{type}</option>
                          ))}
                        </select>
                        <button type="button" className="btn-icon btn-icon-sm" onClick={() => reorderLesson(moduleIndex, lessonIndex, lessonIndex - 1)} disabled={lessonIndex === 0} aria-label="Move lesson up">
                          <ArrowUp aria-hidden="true" />
                        </button>
                        <button type="button" className="btn-icon btn-icon-sm" onClick={() => reorderLesson(moduleIndex, lessonIndex, lessonIndex + 1)} disabled={lessonIndex === module.lessons.length - 1} aria-label="Move lesson down">
                          <ArrowDown aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          className="btn-icon btn-icon-sm"
                          onClick={() => {
                            setModules((current) =>
                              current.map((item) =>
                                item.id === module.id ? { ...item, lessons: item.lessons.filter((entry) => entry.id !== lesson.id) } : item,
                              ),
                            );
                            markDirty();
                          }}
                          aria-label={`Delete ${lesson.title}`}
                        >
                          <X aria-hidden="true" />
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      className="editor-add"
                      onClick={() => {
                        setModules((current) =>
                          current.map((item) =>
                            item.id === module.id
                              ? { ...item, lessons: [...item.lessons, { id: `l-${Date.now()}`, title: "New lesson", type: "video", duration: "05:00" }] }
                              : item,
                          ),
                        );
                        markDirty();
                      }}
                    >
                      <Plus size={11} aria-hidden="true" /> Add lesson
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : null}

        {tab === "overview" ? (
          <div className="stack" style={{ maxWidth: 760 }}>
            <div className="field">
              <label className="label" htmlFor="ed-desc">Course description</label>
              <textarea id="ed-desc" className="textarea" style={{ minHeight: 130 }} value={overview.description} onChange={(event) => { setOverview({ ...overview, description: event.target.value }); markDirty(); }} />
            </div>
            <div className="field-row">
              <div className="field">
                <label className="label" htmlFor="ed-level">Level</label>
                <select id="ed-level" className="select" value={overview.level} onChange={(event) => { setOverview({ ...overview, level: event.target.value as typeof overview.level }); markDirty(); }}>
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
              </div>
              <div className="field">
                <label className="label" htmlFor="ed-cat">Discipline</label>
                <input id="ed-cat" className="input" value={overview.category} onChange={(event) => { setOverview({ ...overview, category: event.target.value }); markDirty(); }} />
              </div>
            </div>
            <div className="field">
              <span className="label">Learning objectives</span>
              {overview.objectives.map((objective, index) => (
                <div className="objective-row" key={`${objective}-${index}`}>
                  <CheckCircle2 size={13} style={{ color: "var(--success)", flex: "none" }} aria-hidden="true" />
                  <span>{objective}</span>
                  <button type="button" className="btn-icon btn-icon-sm" onClick={() => { setOverview({ ...overview, objectives: overview.objectives.filter((_, i) => i !== index) }); markDirty(); }} aria-label={`Remove objective ${index + 1}`}>
                    <Trash2 aria-hidden="true" />
                  </button>
                </div>
              ))}
              <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                <input className="input" placeholder="Add an objective…" value={overview.objectiveDraft} onChange={(event) => setOverview({ ...overview, objectiveDraft: event.target.value })} />
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    if (!overview.objectiveDraft.trim()) return;
                    setOverview({ ...overview, objectives: [...overview.objectives, overview.objectiveDraft.trim()], objectiveDraft: "" });
                    markDirty();
                  }}
                >
                  Add
                </button>
              </div>
            </div>
            <div className="row-between">
              <span style={{ fontSize: 11, color: "var(--ink-3)" }}>Changes are local until you save.</span>
              <button type="button" className="btn btn-primary" onClick={() => save("Overview saved")}>
                Save overview
              </button>
            </div>
          </div>
        ) : null}

        {tab === "resources" ? (
          <div className="stack" style={{ maxWidth: 760 }}>
            <div className="row-between">
              <p style={{ fontSize: 12, color: "var(--ink-2)" }}>Files students can download from the course player.</p>
              <label className="btn btn-secondary btn-sm" htmlFor="ed-resource">
                <UploadCloud aria-hidden="true" /> Add resource
                <input
                  id="ed-resource"
                  type="file"
                  className="sr-only"
                  onChange={(event) => {
                    const file = event.target.files?.[0];
                    if (!file) return;
                    setResources((current) => [...current, { id: `res-${Date.now()}`, name: file.name, size: `${Math.max(1, Math.round(file.size / 1024))} KB` }]);
                    markDirty();
                  }}
                />
              </label>
            </div>
            <div className="card">
              <div className="card-body">
                {resources.map((resource) => (
                  <div className="list-row" key={resource.id}>
                    <span className="feed-glyph" data-tone="primary"><FileText aria-hidden="true" /></span>
                    <div className="grow">
                      <div className="row-title">{resource.name}</div>
                      <div className="row-sub">{resource.size}</div>
                    </div>
                    <button type="button" className="btn-icon btn-icon-sm" onClick={() => { setResources((current) => current.filter((item) => item.id !== resource.id)); markDirty(); }} aria-label={`Remove ${resource.name}`}>
                      <Trash2 aria-hidden="true" />
                    </button>
                  </div>
                ))}
                {resources.length === 0 ? <p style={{ fontSize: 12, color: "var(--ink-3)" }}>No resources attached.</p> : null}
              </div>
            </div>
          </div>
        ) : null}

        {tab === "settings" ? (
          <div className="stack" style={{ maxWidth: 760 }}>
            <div className="field-row">
              <div className="field">
                <label className="label" htmlFor="ed-price">Price (PKR)</label>
                <input id="ed-price" className="input" type="number" value={Math.round(Number(settings.price || 0) * PKR_PER_USD)} onChange={(event) => { setSettings({ ...settings, price: String(Number(event.target.value) / PKR_PER_USD) }); markDirty(); }} />
                <p className="hint">Current list price: {formatCurrency(Number(settings.price) || 0)}</p>
              </div>
              <div className="field">
                <label className="label" htmlFor="ed-status">Status</label>
                <select id="ed-status" className="select" value={settings.status} onChange={(event) => { setSettings({ ...settings, status: event.target.value as typeof settings.status }); markDirty(); }}>
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                  <option value="pending">Pending review</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
            </div>
            <div className="field">
              <label className="label" htmlFor="ed-visibility">Visibility</label>
              <select id="ed-visibility" className="select" value={settings.visibility} onChange={(event) => { setSettings({ ...settings, visibility: event.target.value }); markDirty(); }}>
                <option value="public">Public · listed in the catalogue</option>
                <option value="unlisted">Unlisted · link only</option>
                <option value="private">Private · invitation only</option>
              </select>
            </div>
            <label className="switch">
              <input type="checkbox" checked={settings.certificate} onChange={(event) => { setSettings({ ...settings, certificate: event.target.checked }); markDirty(); }} />
              Issue a certificate on completion
            </label>

            <div className="panel" style={{ borderColor: "color-mix(in srgb, var(--danger) 30%, var(--border))" }}>
              <p style={{ fontSize: 13, fontWeight: 600, color: "var(--danger)" }}>Danger zone</p>
              <p style={{ fontSize: 11, color: "var(--ink-2)", marginTop: 2, marginBottom: 10 }}>
                Archiving hides the course from the catalogue. Enrolled students keep access to the lessons they started.
              </p>
              <button
                type="button"
                className="btn btn-danger-soft btn-sm"
                onClick={() => {
                  setSettings({ ...settings, status: "archived" });
                  markDirty();
                  push({ tone: "warning", title: "Course marked archived", description: "Save to apply in this demo." });
                }}
              >
                Archive course
              </button>
            </div>

            <div className="row-between">
              <span style={{ fontSize: 11, color: "var(--ink-3)" }}>Unsaved settings are lost on reload.</span>
              <button type="button" className="btn btn-primary" onClick={() => save("Settings saved")}>
                <Save aria-hidden="true" /> Save settings
              </button>
            </div>
          </div>
        ) : null}
      </div>

      <Modal
        open={Boolean(previewLesson)}
        onClose={() => setPreviewLesson(null)}
        title={previewLesson?.title ?? "Lesson preview"}
        description={previewLesson ? `${previewLesson.type} · ${previewLesson.duration}` : undefined}
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setPreviewLesson(null)}>Close</button>
            <Link className="btn btn-primary" href={`/student/learn/${course.id}`}>
              <Play aria-hidden="true" /> Open in player
            </Link>
          </>
        }
      >
        <div className="panel" style={{ aspectRatio: "16/7", display: "grid", placeItems: "center", background: "#0E1410", color: "rgba(244,245,251,.65)", borderRadius: 10 }}>
          <div style={{ textAlign: "center" }}>
            <Play size={26} aria-hidden="true" style={{ margin: "0 auto 8px" }} />
            <p style={{ fontSize: 11 }}>Lesson preview · no media streamed</p>
          </div>
        </div>
      </Modal>
    </>
  );
}
