"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Note, QuizAttempt } from "@/types";

interface Submission {
  assignmentId: string;
  fileName: string;
  submittedAt: string;
  note: string;
}

interface AppState {
  enrolledCourseIds: string[];
  completedLessonIds: string[];
  bookmarkedLessonIds: string[];
  bookmarkedCourseIds: string[];
  wishlistCourseIds: string[];
  notes: Note[];
  readNotificationIds: string[];
  recentSearches: string[];
  quizAttempts: QuizAttempt[];
  submissions: Submission[];
  playerSpeed: number;
  enrolled: (courseId: string) => boolean;
  toggleEnrollment: (courseId: string) => void;
  toggleLessonComplete: (lessonId: string) => void;
  toggleLessonBookmark: (lessonId: string) => void;
  toggleCourseBookmark: (courseId: string) => void;
  toggleWishlist: (courseId: string) => void;
  addNote: (note: Omit<Note, "id" | "createdAt">) => void;
  deleteNote: (id: string) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: (ids: string[]) => void;
  pushSearch: (query: string) => void;
  recordQuizAttempt: (attempt: QuizAttempt) => void;
  submitAssignment: (submission: Submission) => void;
  setPlayerSpeed: (speed: number) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      enrolledCourseIds: ["crs-1", "crs-2", "crs-4", "crs-5", "crs-6", "crs-8", "crs-9", "crs-3"],
      completedLessonIds: [
        "crs-1-m1-l1",
        "crs-1-m1-l2",
        "crs-1-m1-l3",
        "crs-1-m2-l1",
        "crs-2-m1-l1",
        "crs-2-m1-l2",
        "crs-2-m1-l3",
        "crs-4-m1-l1",
        "crs-4-m1-l2",
        "crs-4-m1-l3",
        "crs-4-m1-l4",
        "crs-4-m2-l1",
        "crs-4-m2-l2",
        "crs-5-m1-l1",
        "crs-5-m1-l2",
        "crs-9-m1-l1",
        "crs-9-m1-l2",
        "crs-9-m1-l3",
        "crs-9-m2-l1",
        "crs-6-m1-l1",
      ],
      bookmarkedLessonIds: ["crs-2-m2-l3"],
      bookmarkedCourseIds: ["crs-6", "crs-7"],
      wishlistCourseIds: ["crs-7", "crs-11"],
      notes: [
        {
          id: "note-seed-1",
          lessonId: "crs-1-m2-l1",
          courseId: "crs-1",
          courseTitle: "Design Systems That Scale",
          lessonTitle: "From colors to semantic tokens",
          body: "Primitive → semantic → component. Name by intent, not appearance. Test: rename the brand and see what survives.",
          createdAt: "2026-12-07T10:24:00.000Z",
        },
        {
          id: "note-seed-2",
          lessonId: "crs-2-m2-l3",
          courseId: "crs-2",
          courseTitle: "Data Storytelling with Python",
          lessonTitle: "Annotation is the analysis",
          body: "Annotate the inflection point, not the whole line. One sentence near the anomaly > a paragraph in the appendix.",
          createdAt: "2026-12-05T16:02:00.000Z",
        },
      ],
      readNotificationIds: [],
      recentSearches: ["design tokens", "linear algebra eigenvalues"],
      quizAttempts: [
        {
          quizId: "qz-1",
          answers: { "qz-1-q1": 1, "qz-1-q2": 2, "qz-1-q3": 1, "qz-1-q4": 1, "qz-1-q5": 2 },
          score: 88,
          submittedAt: "2026-12-01T12:00:00.000Z",
        },
      ],
      submissions: [
        {
          assignmentId: "asg-2",
          fileName: "chart-rebuild-amelia.pdf",
          submittedAt: "2026-12-08",
          note: "Rebuilt the misleading revenue chart from the article. Annotation on the 2024 methodology change.",
        },
        {
          assignmentId: "asg-12",
          fileName: "spanish-dialogue-week3.mp3",
          submittedAt: "2026-12-09",
          note: "60-second dialogue, second take. Past tense appears at the end.",
        },
      ],
      playerSpeed: 1,
      enrolled: (courseId) => get().enrolledCourseIds.includes(courseId),
      toggleEnrollment: (courseId) =>
        set((state) => ({
          enrolledCourseIds: state.enrolledCourseIds.includes(courseId)
            ? state.enrolledCourseIds.filter((id) => id !== courseId)
            : [...state.enrolledCourseIds, courseId],
        })),
      toggleLessonComplete: (lessonId) =>
        set((state) => ({
          completedLessonIds: state.completedLessonIds.includes(lessonId)
            ? state.completedLessonIds.filter((id) => id !== lessonId)
            : [...state.completedLessonIds, lessonId],
        })),
      toggleLessonBookmark: (lessonId) =>
        set((state) => ({
          bookmarkedLessonIds: state.bookmarkedLessonIds.includes(lessonId)
            ? state.bookmarkedLessonIds.filter((id) => id !== lessonId)
            : [...state.bookmarkedLessonIds, lessonId],
        })),
      toggleCourseBookmark: (courseId) =>
        set((state) => ({
          bookmarkedCourseIds: state.bookmarkedCourseIds.includes(courseId)
            ? state.bookmarkedCourseIds.filter((id) => id !== courseId)
            : [...state.bookmarkedCourseIds, courseId],
        })),
      toggleWishlist: (courseId) =>
        set((state) => ({
          wishlistCourseIds: state.wishlistCourseIds.includes(courseId)
            ? state.wishlistCourseIds.filter((id) => id !== courseId)
            : [...state.wishlistCourseIds, courseId],
        })),
      addNote: (note) =>
        set((state) => ({
          notes: [
            {
              ...note,
              id: `note-${Date.now()}`,
              createdAt: new Date().toISOString(),
            },
            ...state.notes,
          ],
        })),
      deleteNote: (id) => set((state) => ({ notes: state.notes.filter((note) => note.id !== id) })),
      markNotificationRead: (id) =>
        set((state) => ({
          readNotificationIds: state.readNotificationIds.includes(id)
            ? state.readNotificationIds
            : [...state.readNotificationIds, id],
        })),
      markAllNotificationsRead: (ids) =>
        set((state) => ({
          readNotificationIds: Array.from(new Set([...state.readNotificationIds, ...ids])),
        })),
      pushSearch: (query) =>
        set((state) => ({
          recentSearches: [query, ...state.recentSearches.filter((item) => item !== query)].slice(0, 6),
        })),
      recordQuizAttempt: (attempt) =>
        set((state) => ({
          quizAttempts: [...state.quizAttempts.filter((item) => item.quizId !== attempt.quizId), attempt],
        })),
      submitAssignment: (submission) =>
        set((state) => ({
          submissions: [...state.submissions.filter((item) => item.assignmentId !== submission.assignmentId), submission],
        })),
      setPlayerSpeed: (speed) => set({ playerSpeed: speed }),
    }),
    {
      name: "eduvance-store",
      version: 1,
      skipHydration: true,
      partialize: (state) => ({
        enrolledCourseIds: state.enrolledCourseIds,
        completedLessonIds: state.completedLessonIds,
        bookmarkedLessonIds: state.bookmarkedLessonIds,
        bookmarkedCourseIds: state.bookmarkedCourseIds,
        wishlistCourseIds: state.wishlistCourseIds,
        notes: state.notes,
        readNotificationIds: state.readNotificationIds,
        recentSearches: state.recentSearches,
        quizAttempts: state.quizAttempts,
        submissions: state.submissions,
        playerSpeed: state.playerSpeed,
      }),
    },
  ),
);
