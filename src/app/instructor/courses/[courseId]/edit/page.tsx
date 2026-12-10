import { notFound } from "next/navigation";
import { courseById, courses } from "@/data/courses";
import { CourseEditor } from "@/features/instructor/CourseEditor";

export function generateStaticParams() {
  return courses.map((course) => ({ courseId: course.id }));
}

export default async function EditCoursePage({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = await params;
  const course = courseById(courseId);
  if (!course) notFound();
  return <CourseEditor course={course} />;
}
