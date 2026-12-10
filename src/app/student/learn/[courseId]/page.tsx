import { notFound } from "next/navigation";
import { courseById, courses } from "@/data/courses";
import { CoursePlayer } from "@/features/learning/CoursePlayer";

export function generateStaticParams() {
  return courses.map((course) => ({ courseId: course.id }));
}

export default async function LearnPage({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = await params;
  const course = courseById(courseId);
  if (!course) notFound();
  return <CoursePlayer course={course} />;
}
