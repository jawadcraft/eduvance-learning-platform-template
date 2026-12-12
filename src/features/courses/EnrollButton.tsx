"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, CreditCard, Heart, Lock, ShieldCheck } from "lucide-react";
import type { Course } from "@/types";
import { useAppStore } from "@/store/useAppStore";
import { useToastStore } from "@/store/useToastStore";
import { Modal } from "@/components/ui/Overlays";
import { formatCurrency } from "@/lib/utils";

export function EnrollButton({ course }: { course: Course }) {
  const router = useRouter();
  const push = useToastStore((state) => state.push);
  const enrolled = useAppStore((state) => state.enrolledCourseIds.includes(course.id));
  const toggleEnrollment = useAppStore((state) => state.toggleEnrollment);
  const wishlisted = useAppStore((state) => state.wishlistCourseIds.includes(course.id));
  const toggleWishlist = useAppStore((state) => state.toggleWishlist);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [method, setMethod] = useState<"card" | "paypal">("card");

  const completeEnrollment = () => {
    toggleEnrollment(course.id);
    setCheckoutOpen(false);
    push({
      tone: "success",
      title: "Enrolled · demo checkout",
      description: `${course.title} was added to your courses. No payment was taken.`,
    });
    router.push(`/student/learn/${course.id}`);
  };

  return (
    <div className="stack-sm">
      {enrolled ? (
        <Link className="btn btn-primary btn-lg btn-block" href={`/student/learn/${course.id}`}>
          Continue learning <ArrowRight aria-hidden="true" />
        </Link>
      ) : (
        <button
          type="button"
          className="btn btn-primary btn-lg btn-block"
          onClick={() => {
            if (course.price === 0) {
              completeEnrollment();
            } else {
              setCheckoutOpen(true);
            }
          }}
        >
          {course.price === 0 ? "Enroll for free" : "Enroll now"} <ArrowRight aria-hidden="true" />
        </button>
      )}

      <button
        type="button"
        className="btn btn-secondary btn-block"
        onClick={() => {
          toggleWishlist(course.id);
          push({
            tone: "info",
            title: wishlisted ? "Removed from wishlist" : "Saved to wishlist",
            description: wishlisted ? undefined : "Find it later in your wishlist.",
          });
        }}
      >
        <Heart
          aria-hidden="true"
          style={wishlisted ? { fill: "currentColor", color: "var(--danger)" } : undefined}
        />
        {wishlisted ? "Saved to wishlist" : "Add to wishlist"}
      </button>

      <Modal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        title="Checkout · demonstration"
        description="This is a UI demonstration. No payment details are collected and no charge is made."
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setCheckoutOpen(false)}>
              Cancel
            </button>
            <button type="button" className="btn btn-primary" onClick={completeEnrollment}>
              <Lock aria-hidden="true" /> Complete enrollment
            </button>
          </>
        }
      >
        <div className="stack">
          <div className="panel" style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <span className="stat-icon" style={{ background: "var(--primary-soft)", color: "var(--primary)" }}>
              <CreditCard aria-hidden="true" />
            </span>
            <div style={{ minWidth: 0 }}>
              <p style={{ fontWeight: 600, fontSize: 13, color: "var(--ink)" }}>{course.title}</p>
              <p style={{ fontSize: 11, color: "var(--ink-3)" }}>Lifetime access · certificate included</p>
            </div>
            <strong style={{ marginLeft: "auto", fontFamily: "var(--font-display)", fontSize: 16 }}>
              {formatCurrency(course.price)}
            </strong>
          </div>

          <div className="field">
            <span className="label">Payment method</span>
            <div className="filter-options">
              <label className="filter-option" style={{ fontSize: 13 }}>
                <input type="radio" name="pay" checked={method === "card"} onChange={() => setMethod("card")} />
                Card ending in 4242 <span className="badge badge-success" style={{ marginLeft: "auto" }}>Visa</span>
              </label>
              <label className="filter-option" style={{ fontSize: 13 }}>
                <input type="radio" name="pay" checked={method === "paypal"} onChange={() => setMethod("paypal")} />
                PayPal (simulated)
              </label>
            </div>
          </div>

          <div className="panel" style={{ fontSize: 12 }}>
            <div className="row-between" style={{ paddingBottom: 6 }}>
              <span style={{ color: "var(--ink-2)" }}>Subtotal</span>
              <span className="tabular">{formatCurrency(course.price)}</span>
            </div>
            <div className="row-between" style={{ paddingBottom: 6 }}>
              <span style={{ color: "var(--ink-2)" }}>Tax (demo)</span>
              <span className="tabular">{formatCurrency(0)}</span>
            </div>
            <div className="row-between" style={{ borderTop: "1px solid var(--border)", paddingTop: 8, fontWeight: 600 }}>
              <span>Total</span>
              <span className="tabular">{formatCurrency(course.price)}</span>
            </div>
          </div>

          <p className="hint" style={{ display: "flex", gap: 6, alignItems: "center" }}>
            <ShieldCheck size={14} aria-hidden="true" /> Simulated payment only · no card data is requested or stored.
          </p>
        </div>
      </Modal>
    </div>
  );
}
