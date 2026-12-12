"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Minus } from "lucide-react";
import { Accordion } from "@/components/ui/Accordion";
import { formatCurrency } from "@/lib/utils";

const plans = [
  {
    id: "learner",
    name: "Learner",
    price: 0,
    annual: 0,
    tagline: "For the curious, starting today.",
    description: "Free courses, a real dashboard, and no card required.",
    features: [
      "All free courses",
      "Progress, notes, and bookmarks",
      "Community discussions",
      "Course previews and lesson plans",
    ],
    cta: "Create account",
    href: "/register",
    featured: false,
  },
  {
    id: "plus",
    name: "Plus",
    price: 24,
    annual: 19,
    tagline: "For the committed learner.",
    description: "The full catalogue, certificates, and live classes.",
    features: [
      "The full course catalogue",
      "Certificates and offline lessons",
      "Live class access",
      "Unlimited notes and quizzes",
      "Priority support",
    ],
    cta: "Choose Plus",
    href: "/register",
    featured: true,
  },
  {
    id: "institution",
    name: "Institution",
    price: null,
    annual: null,
    tagline: "For schools, teams, and universities.",
    description: "Seats, administration, and the full instructor studio.",
    features: [
      "Admin console and reporting",
      "Seat management and invoicing",
      "Instructor studio for faculty",
      "Role and permission management",
      "Named success contact",
    ],
    cta: "Talk to us",
    href: "/contact",
    featured: false,
  },
];

const comparison = [
  { label: "Free courses", learner: true, plus: true, institution: true },
  { label: "Full catalogue", learner: false, plus: true, institution: true },
  { label: "Certificates", learner: false, plus: true, institution: true },
  { label: "Live classes", learner: false, plus: true, institution: true },
  { label: "Offline lessons", learner: false, plus: true, institution: true },
  { label: "Instructor feedback", learner: "limited", plus: true, institution: true },
  { label: "Admin console", learner: false, plus: false, institution: true },
  { label: "Seat management", learner: false, plus: false, institution: true },
  { label: "SSO & provisioning", learner: false, plus: false, institution: true },
  { label: "Usage reporting", learner: false, plus: false, institution: true },
];

const pricingFaqs = [
  {
    title: "Can I cancel Plus at any time?",
    content:
      "Yes. Cancelling stops the next charge, and your access continues until the end of the current period. Your notes and progress stay in your account.",
  },
  {
    title: "Is there a student discount?",
    content:
      "Verified students and educators can request reduced pricing. Institutions already receive seat-based rates through their administrator.",
  },
  {
    title: "What happens to my certificates if I downgrade?",
    content:
      "Certificates you have already earned remain yours, with their credential IDs. Plus only gates new certificate issuance.",
  },
  {
    title: "How do institution seats work?",
    content:
      "An administrator buys a number of seats and invites learners by email. Seats can be reassigned between people, and usage is reported in the admin console.",
  },
];

function Mark({ value }: { value: boolean | string }) {
  if (value === true) return <Check aria-label="Included" />;
  if (value === "limited") return <span className="badge badge-neutral">Limited</span>;
  return <Minus className="dash" size={14} aria-label="Not included" style={{ margin: "0 auto" }} />;
}

export function PricingSection() {
  const [annual, setAnnual] = useState(false);

  return (
    <>
      <div style={{ display: "flex", justifyContent: "center", marginBottom: "var(--space-6)" }}>
        <div className="segmented" role="group" aria-label="Billing period">
          <button type="button" aria-pressed={!annual} onClick={() => setAnnual(false)}>
            Monthly
          </button>
          <button type="button" aria-pressed={annual} onClick={() => setAnnual(true)}>
            Annual · save 20%
          </button>
        </div>
      </div>

      <div className="pricing-grid">
        {plans.map((plan) => (
          <article className={`price-card${plan.featured ? " is-featured" : ""}`} key={plan.id}>
            <div className="plan-name">
              <span>{plan.name}</span>
              {plan.featured ? <span className="badge badge-primary">Most chosen</span> : null}
            </div>
            <div>
              <div className="plan-price">
                {plan.price === null ? (
                  "Custom"
                ) : plan.price === 0 ? (
                  "Rs 0"
                ) : (
                  <>
                    {formatCurrency(annual ? plan.annual : plan.price)}
                    <span> / month{annual && plan.price > 0 ? ", billed annually" : ""}</span>
                  </>
                )}
              </div>
              <p className="plan-desc" style={{ marginTop: 6 }}>{plan.description}</p>
            </div>
            <ul className="plan-features">
              {plan.features.map((feature) => (
                <li key={feature}>
                  <Check aria-hidden="true" /> {feature}
                </li>
              ))}
            </ul>
            <Link className={`btn ${plan.featured ? "btn-primary" : "btn-secondary"} btn-block`} href={plan.href}>
              {plan.cta} <ArrowRight aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>

      <div className="compare-wrap">
        <div className="section-head">
          <h2 className="section-title">
            <span className="idx">A</span> Compare the plans
          </h2>
        </div>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Feature</th>
                <th>Learner</th>
                <th>Plus</th>
                <th>Institution</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.label}>
                  <td>
                    <strong>{row.label}</strong>
                  </td>
                  <td>
                    <Mark value={row.learner} />
                  </td>
                  <td>
                    <Mark value={row.plus} />
                  </td>
                  <td>
                    <Mark value={row.institution} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="pricing-faq">
        <div>
          <div className="mkt-margin-note">
            <span className="num">B</span>
            <span>Billing questions</span>
          </div>
          <h2 className="mkt-sec-title" style={{ marginTop: 12, fontSize: "var(--text-2xl)" }}>
            The fine print, in plain words.
          </h2>
          <p className="mkt-sec-lede">
            Subscriptions renew automatically. Institutions are invoiced. Nothing here is designed to
            be hard to cancel.
          </p>
          <Link className="btn btn-secondary" href="/contact" style={{ marginTop: 18 }}>
            Ask billing a question
          </Link>
        </div>
        <Accordion items={pricingFaqs} />
      </div>
    </>
  );
}
