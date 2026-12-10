import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CourseWizard } from "@/features/instructor/CourseWizard";

export const metadata: Metadata = { title: "Create a course" };

export default function CreateCoursePage() {
  return (
    <>
      <div style={{ marginBottom: 18 }}>
        <Link href="/instructor/courses" className="section-link" style={{ marginBottom: 8 }}>
          <ArrowLeft size={13} aria-hidden="true" /> My courses
        </Link>
        <h1 className="page-title" style={{ marginTop: 8 }}>Create a course</h1>
        <p className="page-desc">
          Seven steps from an idea to something a student can finish. Your draft is saved in this
          browser as you go.
        </p>
      </div>
      <CourseWizard />
    </>
  );
}
