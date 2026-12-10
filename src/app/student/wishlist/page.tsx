"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Heart, ShoppingBag } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { useToastStore } from "@/store/useToastStore";
import { courses } from "@/data/courses";
import { formatCurrency } from "@/lib/utils";
import { PageHeader } from "@/components/ui/PageHeader";
import { CourseCover } from "@/components/courses/CourseCover";
import { EmptyState } from "@/components/ui/Feedback";

export default function WishlistPage() {
  const wishlistIds = useAppStore((state) => state.wishlistCourseIds);
  const enrolledIds = useAppStore((state) => state.enrolledCourseIds);
  const toggleWishlist = useAppStore((state) => state.toggleWishlist);
  const toggleEnrollment = useAppStore((state) => state.toggleEnrollment);
  const push = useToastStore((state) => state.push);
  const router = useRouter();
  const saved = courses.filter((course) => wishlistIds.includes(course.id));

  return (
    <>
      <PageHeader
        title="Wishlist"
        description="Courses you are considering. Enroll when the timing fits; nothing expires."
        actions={
          <Link className="btn btn-secondary" href="/student/discover">
            Find more courses
          </Link>
        }
      />

      {saved.length ? (
        <div className="grid grid-3">
          {saved.map((course) => {
            const enrolled = enrolledIds.includes(course.id);
            return (
              <article className="wish-card" key={course.id}>
                <Link href={`/courses/${course.slug}`} aria-label={`Open ${course.title}`}>
                  <CourseCover course={course} />
                </Link>
                <div className="wish-body">
                  <span className="badge badge-primary">{course.category}</span>
                  <h3>{course.title}</h3>
                  <p>{course.level} · {course.durationHours}h · {course.rating.toFixed(1)} rating</p>
                  <div className="wish-foot">
                    <span className="course-price" style={{ fontSize: 14 }}>
                      {course.price === 0 ? "Free" : formatCurrency(course.price)}
                    </span>
                    <div style={{ display: "flex", gap: 4 }}>
                      <button
                        type="button"
                        className="btn-icon btn-icon-sm"
                        onClick={() => {
                          toggleWishlist(course.id);
                          push({ tone: "info", title: "Removed from wishlist" });
                        }}
                        aria-label={`Remove ${course.title} from wishlist`}
                      >
                        <Heart fill="currentColor" style={{ color: "var(--danger)" }} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => {
                          if (enrolled) {
                            router.push(`/student/learn/${course.id}`);
                            return;
                          }
                          toggleEnrollment(course.id);
                          push({ tone: "success", title: "Enrolled · demo", description: course.title });
                        }}
                      >
                        {enrolled ? "Go to course" : "Enroll"}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="card">
          <EmptyState
            icon={<ShoppingBag />}
            title="Your wishlist is empty"
            description="Save a course from its detail page and it will appear here, ready when you are."
            action={
              <Link className="btn btn-secondary" href="/courses">
                Browse the catalogue
              </Link>
            }
          />
        </div>
      )}
    </>
  );
}
