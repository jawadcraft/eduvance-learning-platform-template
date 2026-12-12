import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/features/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Talk to EDUVANCE about courses, institutions, instructing, or technical support.",
};

const channels = [
  { icon: Mail, label: "General", value: "hello@eduvance.pk", href: "mailto:hello@eduvance.pk" },
  { icon: Mail, label: "Support", value: "support@eduvance.pk", href: "mailto:support@eduvance.pk" },
  { icon: Phone, label: "Institutions", value: "+92 42 111 338 826", href: "tel:+9242111338826" },
  {
    icon: MapPin,
    label: "Head office",
    value: "Office 402, Arfa Software Technology Park, Ferozepur Road, Lahore 54600, Punjab, Pakistan",
  },
  { icon: Clock, label: "Hours", value: "Mon–Fri, 09:00–18:00 PKT" },
];

export default function ContactPage() {
  return (
    <>
      <header className="pub-head">
        <div className="container-wide">
          <div className="pub-head-grid">
            <div className="mkt-margin-note">
              <span className="num">08</span>
              <span>Contact</span>
            </div>
            <div>
              <h1>Say what you need. We will route it.</h1>
              <p className="lede">
                Course questions, institution pilots, instructor applications, billing, or a bug in
                the player. There is a real queue behind this form.
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="pub-body">
        <div className="container-wide contact-grid">
          <ContactForm />

          <aside className="contact-card" aria-label="Contact details">
            <span className="margin-mark">
              <span className="square" /> Direct lines
            </span>
            <div className="contact-list">
              {channels.map((channel) => {
                const Icon = channel.icon;
                return (
                  <div className="contact-item" key={channel.label}>
                    <span className="glyph" aria-hidden="true">
                      <Icon />
                    </span>
                    <div>
                      <strong>{channel.label}</strong>
                      {channel.href ? (
                        <a href={channel.href} style={{ color: "var(--ink-2)" }}>
                          {channel.value}
                        </a>
                      ) : (
                        <span>{channel.value}</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
            <div style={{ borderTop: "1px solid var(--border)", marginTop: 18, paddingTop: 14, fontSize: 11, color: "var(--ink-2)", lineHeight: 1.6 }}>
              Looking for an answer instead? The{" "}
              <Link href="/help" style={{ color: "var(--primary)" }}>help center</Link> and{" "}
              <Link href="/faq" style={{ color: "var(--primary)" }}>FAQ</Link> cover most of the common ground.
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
