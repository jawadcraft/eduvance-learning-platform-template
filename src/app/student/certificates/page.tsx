"use client";

import Link from "next/link";
import { Award, Check, Copy, Download, FileCheck2, Printer, ShieldCheck } from "lucide-react";
import type { CertificateRecord } from "@/types";
import { certificates } from "@/data/academic";
import { courseById, courses } from "@/data/courses";
import { instructorById } from "@/data/instructors";
import { useAppStore } from "@/store/useAppStore";
import { useToastStore } from "@/store/useToastStore";
import { computeCourseProgress } from "@/hooks/useCourseProgress";
import { formatDate } from "@/lib/utils";
import { PageHeader } from "@/components/ui/PageHeader";

function certificateHtml(cert: CertificateRecord, autoPrint: boolean): string {
  const course = courseById(cert.courseId);
  const instructor = course ? instructorById(course.instructorId) : undefined;
  return `<!doctype html>
<html><head><meta charset="utf-8" />
<title>${cert.courseTitle} · EDUVANCE Certificate</title>
<style>
  @page { size: A4 landscape; margin: 0; }
  * { box-sizing: border-box; }
  body { margin: 0; background: #EFEEE5; font-family: "Segoe UI", Arial, sans-serif; color: #1E2620; display: grid; place-items: center; min-height: 100vh; padding: 24px; }
  .sheet { width: 1040px; max-width: 100%; aspect-ratio: 1.414 / 1; background: #FBFAF3; border: 1px solid #E5E1D6; position: relative; padding: 64px 72px; display: flex; flex-direction: column; }
  .sheet::before { content: ""; position: absolute; inset: 22px; border: 1px solid #D2CDBF; pointer-events: none; }
  .sheet::after { content: ""; position: absolute; right: -60px; bottom: -60px; width: 260px; height: 260px; border-radius: 50%; border: 1px solid rgba(35, 92, 70, 0.25); box-shadow: 0 0 0 34px rgba(35, 92, 70, 0.045), 0 0 0 68px rgba(35, 92, 70, 0.03); }
  .brand { display: flex; align-items: center; gap: 10px; font-weight: 700; letter-spacing: 0.18em; font-size: 11px; }
  .mark { width: 30px; height: 30px; background: #1E2620; color: #F5F3EC; display: grid; place-items: center; border-radius: 7px; font-size: 14px; letter-spacing: -0.04em; }
  .kicker { margin-top: 64px; font-size: 10px; letter-spacing: 0.22em; text-transform: uppercase; color: #626F64; }
  h1 { font-family: Georgia, "Times New Roman", serif; font-weight: 400; font-size: 46px; margin: 12px 0 4px; letter-spacing: -0.02em; }
  .name { font-family: Georgia, "Times New Roman", serif; font-size: 34px; margin: 26px 0 8px; color: #1E2620; }
  .copy { font-size: 13px; color: #55635A; line-height: 1.6; }
  .course { font-family: Georgia, "Times New Roman", serif; font-size: 24px; margin: 6px 0; color: #235C46; }
  .meta { margin-top: auto; display: flex; justify-content: space-between; align-items: flex-end; gap: 24px; font-size: 10px; color: #55635A; }
  .meta strong { display: block; color: #1E2620; font-size: 12px; margin-top: 2px; font-weight: 600; }
  .sig { border-top: 1px solid #D2CDBF; padding-top: 6px; min-width: 200px; }
  .seal { width: 78px; height: 78px; border-radius: 50%; border: 1px solid rgba(35, 92, 70, 0.5); color: #235C46; display: grid; place-items: center; text-align: center; font-size: 8px; letter-spacing: 0.1em; line-height: 1.4; flex: none; }
</style></head>
<body>
  <div class="sheet">
    <div class="brand"><span class="mark">E</span> EDUVANCE</div>
    <div class="kicker">Certificate of completion</div>
    <h1>This certifies that</h1>
    <div class="name">Ayesha Khan</div>
    <div class="copy">has successfully completed the course</div>
    <div class="course">${cert.courseTitle}</div>
    <div class="copy">${cert.hours} learning hours · Awarded with ${cert.grade} · Issued ${formatDate(cert.issued)}</div>
    <div class="meta">
      <div class="sig">Credential ID<strong>${cert.credential}</strong></div>
      <div class="sig">Instructor<strong>${instructor?.name ?? "EDUVANCE Faculty"}</strong></div>
      <div class="seal">VERIFIED<br />EDUVANCE<br />2026</div>
    </div>
  </div>
  ${autoPrint ? "<script>window.onload = function () { window.print(); };</script>" : ""}
</body></html>`;
}

export default function CertificatesPage() {
  const completedIds = useAppStore((state) => state.completedLessonIds);
  const enrolledIds = useAppStore((state) => state.enrolledCourseIds);
  const push = useToastStore((state) => state.push);

  const nearCompletion = courses
    .filter((course) => enrolledIds.includes(course.id) && !certificates.some((cert) => cert.courseId === course.id))
    .map((course) => ({ course, ...computeCourseProgress(course, completedIds) }))
    .filter((entry) => entry.progress >= 50)
    .slice(0, 2);

  const openCertificate = (cert: CertificateRecord, autoPrint: boolean) => {
    const win = window.open("", "_blank");
    if (!win) {
      push({ tone: "warning", title: "Popup blocked", description: "Allow popups to print or preview the certificate." });
      return;
    }
    win.document.write(certificateHtml(cert, autoPrint));
    win.document.close();
  };

  const downloadCertificate = (cert: CertificateRecord) => {
    const blob = new Blob([certificateHtml(cert, false)], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `eduvance-certificate-${cert.credential}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    push({ tone: "success", title: "Certificate downloaded", description: "HTML file · open it and print to PDF." });
  };

  return (
    <>
      <PageHeader
        title="Certificates"
        description="Proof of completion, with hours, grade band, and a credential ID you can share."
        actions={
          <Link className="btn btn-secondary" href="/student/courses">
            View my courses
          </Link>
        }
      />

      <div className="cert-grid">
        {certificates.map((cert) => {
          const course = courseById(cert.courseId);
          const accent = course?.accent ?? "#235C46";
          const instructor = course ? instructorById(course.instructorId) : undefined;
          return (
            <article className="cert-card" key={cert.id} style={{ "--cert-accent": accent } as React.CSSProperties}>
              <div className="cert-preview">
                <div className="cert-brand">
                  <span className="brand-mark" aria-hidden="true">
                    <span>E</span>
                  </span>
                  EDUVANCE
                </div>
                <div className="cert-body">
                  <span className="cert-eyebrow">Certificate of completion</span>
                  <span className="cert-name">Ayesha Khan</span>
                  <span className="cert-course">{cert.courseTitle}</span>
                </div>
                <div className="cert-foot">
                  <div className="cert-meta">
                    <strong>{instructor?.name ?? "EDUVANCE Faculty"}</strong>
                    {formatDate(cert.issued)} · {cert.credential}
                  </div>
                  <span className="cert-seal" aria-hidden="true">
                    EDU
                    <br />
                    ID
                  </span>
                </div>
              </div>
              <div className="cert-info">
                <div>
                  <p className="cert-info-title">{cert.hours} hours · {cert.grade}</p>
                  <p className="cert-info-sub">Issued {formatDate(cert.issued)} · {cert.credential}</p>
                </div>
                <div style={{ display: "flex", gap: 4 }}>
                  <button
                    type="button"
                    className="btn-icon"
                    onClick={() => {
                      navigator.clipboard?.writeText(cert.credential);
                      push({ tone: "success", title: "Credential ID copied" });
                    }}
                    aria-label="Copy credential ID"
                    title="Copy credential ID"
                  >
                    <Copy aria-hidden="true" />
                  </button>
                  <button type="button" className="btn-icon" onClick={() => openCertificate(cert, true)} aria-label="Print certificate" title="Print">
                    <Printer aria-hidden="true" />
                  </button>
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => downloadCertificate(cert)}>
                    <Download aria-hidden="true" /> Download
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {nearCompletion.length ? (
        <section style={{ marginTop: "var(--space-8)" }}>
          <div className="section-head">
            <h2 className="section-title">
              <span className="idx">NEXT</span> Almost certified
            </h2>
          </div>
          <div className="grid grid-2">
            {nearCompletion.map(({ course, progress, done, total }) => (
              <div className="card" key={course.id}>
                <div className="card-body" style={{ display: "flex", gap: 14, alignItems: "center" }}>
                  <span className="stat-icon" style={{ background: "var(--warning-soft)", color: "var(--warning)" }}>
                    <Award aria-hidden="true" />
                  </span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: 13, fontWeight: 600 }}>{course.title}</p>
                    <p style={{ fontSize: 11, color: "var(--ink-3)" }}>
                      {done}/{total} lessons · {progress}% complete
                    </p>
                    <div className="progress" style={{ marginTop: 6, maxWidth: 260 }}>
                      <div className="progress-bar is-warning" style={{ width: `${progress}%` }} />
                    </div>
                  </div>
                  <Link className="btn btn-secondary btn-sm" href={`/student/learn/${course.id}`}>
                    Continue
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <section className="card" style={{ marginTop: "var(--space-8)" }}>
        <div className="card-header">
          <div>
            <h2 className="card-title">How certificates work</h2>
            <p className="card-subtitle">What the credential does and does not claim</p>
          </div>
          <ShieldCheck size={17} style={{ color: "var(--ink-3)" }} aria-hidden="true" />
        </div>
        <div className="card-body">
          <div className="grid grid-3">
            {[
              { icon: FileCheck2, title: "Completion, verified", body: "Issued after all lessons are complete and the final average passes." },
              { icon: Award, title: "Grade band", body: "Merit or Distinction appears on the certificate along with learning hours." },
              { icon: ShieldCheck, title: "Shareable ID", body: "Each credential has an ID an institution can reference. Not university credit." },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} style={{ display: "flex", gap: 10 }}>
                  <span className="feed-glyph" data-tone="primary" aria-hidden="true">
                    <Icon />
                  </span>
                  <div>
                    <p style={{ fontSize: 12, fontWeight: 600 }}>{item.title}</p>
                    <p style={{ fontSize: 11, color: "var(--ink-2)", lineHeight: 1.5, marginTop: 1 }}>{item.body}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <p className="hint" style={{ marginTop: 14, display: "flex", gap: 6, alignItems: "center" }}>
            <Check size={12} aria-hidden="true" /> Demonstration certificates · sample data, real printable layout.
          </p>
        </div>
      </section>
    </>
  );
}
