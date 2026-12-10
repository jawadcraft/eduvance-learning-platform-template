import type { Metadata } from "next";
import { PricingSection } from "@/features/pricing/PricingSection";

export const metadata: Metadata = {
  title: "Pricing",
  description: "EDUVANCE plans for individual learners, professionals, and institutions.",
};

export default function PricingPage() {
  return (
    <>
      <header className="pub-head">
        <div className="container-wide">
          <div className="pub-head-grid">
            <div className="mkt-margin-note">
              <span className="num">07</span>
              <span>Plans</span>
            </div>
            <div>
              <h1>Pay for the learning, not the lock-in.</h1>
              <p className="lede">
                Start free. Plus opens the whole catalogue. Institutions get seats, reporting, and
                the admin console. Every plan can leave without a phone call.
              </p>
            </div>
          </div>
        </div>
      </header>
      <div className="pub-body">
        <div className="container-wide">
          <PricingSection />
        </div>
      </div>
    </>
  );
}
