"use client";

import { useMemo } from "react";
import { useAppStore } from "@/store/useAppStore";
import { pct } from "@/lib/utils";
import type { Course } from "@/types";

export interface CourseProgress {
  lessons: Course["modules"][number]["lessons"];
  done: number;
  total: number;
  progress: number;
  next?: Course["modules"][number]["lessons"][number];
}

export function computeCourseProgress(course: Course, completedLessonIds: string[]): CourseProgress {
  const lessons = course.modules.flatMap((module) => module.lessons);
  const done = lessons.filter((lesson) => completedLessonIds.includes(lesson.id)).length;
  return {
    lessons,
    done,
    total: lessons.length,
    progress: lessons.length ? pct(done, lessons.length) : 0,
    next: lessons.find((lesson) => !completedLessonIds.includes(lesson.id)),
  };
}

export function useCourseProgress(course: Course): CourseProgress {
  const completed = useAppStore((state) => state.completedLessonIds);
  return useMemo(() => computeCourseProgress(course, completed), [course, completed]);
}
