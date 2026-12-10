import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { courseById, courses } from "@/data/courses";
import { StudentCourseDetail } from "@/features/student/StudentCourseDetail";

export function generateStaticParams() {
  return courses.map((course) => ({ courseId: course.id }));
}

export default async function StudentCoursePage({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = await params;
  const course = courseById(courseId);
  if (!course) notFound();
  return <StudentCourseDetail course={course} />;
}
