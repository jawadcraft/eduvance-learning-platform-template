"use client";

import { useState } from "react";
import { CreditCard, Download, Landmark, Wallet } from "lucide-react";
import { earningsSummary, instructorMonthly, payoutHistory, studioCourses } from "@/data/instructor-studio";
import { downloadCsv, formatCurrency, formatDate, PKR_PER_USD } from "@/lib/utils";
import { useToastStore } from "@/store/useToastStore";
import { PageHeader } from "@/components/ui/PageHeader";
import { AreaTrend } from "@/components/charts/AreaTrend";
import { DonutBreakdown } from "@/components/charts/DonutBreakdown";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Modal } from "@/components/ui/Overlays";

export default function InstructorEarningsPage() {
  const push = useToastStore((state) => state.push);
  const [payouts, setPayouts] = useState(payoutHistory);
  const [payoutOpen, setPayoutOpen] = useState(false);
  const [amount, setAmount] = useState(String(Math.round(earningsSummary.available * PKR_PER_USD)));
  const [method, setMethod] = useState("Bank transfer · SEB");

  const requestPayout = () => {
    const requestedPkr = Number(amount);
    const value = Math.round((requestedPkr / PKR_PER_USD) * 100) / 100;
    if (!requestedPkr || value > earningsSummary.available) {
      push({ tone: "warning", title: "Check the amount", description: `You can request up to ${formatCurrency(earningsSummary.available)}.` });
      return;
    }
    setPayouts((current) => [
      { id: `PO-REQ-${Date.now().toString().slice(-4)}`, date: new Date().toISOString().slice(0, 10), amount: value, method, status: "scheduled" },
      ...current,
    ]);
    setPayoutOpen(false);
    push({ tone: "success", title: "Payout requested · demo", description: `${formatCurrency(value)} via ${method}. No money moved.` });
  };

  return (
    <>
      <PageHeader
        title="Earnings"
        description="Revenue share, payout history, and the next transfer. Instructor share is 80% after payment processing."
        actions={
          <>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() =>
                downloadCsv(
                  "eduvance-payouts.csv",
                  payouts.map((payout) => ({ id: payout.id, date: payout.date, amount: payout.amount, method: payout.method, status: payout.status })),
                )
              }
            >
              <Download aria-hidden="true" /> Export
            </button>
            <button type="button" className="btn btn-primary" onClick={() => setPayoutOpen(true)}>
              <Wallet aria-hidden="true" /> Request payout
            </button>
          </>
        }
      />

      <section className="card earnings-hero">
        <div>
          <span className="margin-mark">
            <span className="square" /> Available balance
          </span>
          <div className="earnings-balance">{formatCurrency(earningsSummary.available)}</div>
          <p>
            Next automatic payout <strong>{earningsSummary.nextPayout}</strong> ·{" "}
            {formatCurrency(earningsSummary.pending)} pending
          </p>
        </div>
        <div className="earnings-facts">
          <div>
            <strong>{formatCurrency(earningsSummary.lifetime)}</strong>
            <span>Lifetime earnings</span>
          </div>
          <div>
            <strong>{earningsSummary.share}%</strong>
            <span>Instructor share</span>
          </div>
          <div>
            <strong>{studioCourses.reduce((total, course) => total + course.students, 0).toLocaleString("en-US")}</strong>
            <span>Enrolled learners</span>
          </div>
        </div>
      </section>

      <div className="grid grid-2" style={{ marginTop: "var(--space-4)" }}>
        <div className="chart-card">
          <div className="chart-head">
            <div>
              <h2 className="chart-title">Monthly earnings</h2>
              <p className="chart-sub">Instructor share · last six months</p>
            </div>
            <div className="chart-total">{formatCurrency(instructorMonthly.reduce((total, month) => total + month.revenue, 0))}</div>
          </div>
          <AreaTrend data={instructorMonthly} xKey="month" series={[{ key: "revenue", label: "Earnings" }]} height={230} valueKind="currency" />
        </div>
        <div className="chart-card">
          <div className="chart-head">
            <div>
              <h2 className="chart-title">Revenue by course</h2>
              <p className="chart-sub">Lifetime, instructor share</p>
            </div>
          </div>
          <DonutBreakdown
            data={studioCourses.filter((course) => course.revenue > 0).map((course) => ({ name: course.title.split(" ").slice(0, 2).join(" "), value: course.revenue }))}
            centerValue={formatCurrency(studioCourses.reduce((total, course) => total + course.revenue, 0))}
            centerLabel="Lifetime"
            height={230}
            valueKind="currency"
          />
        </div>
      </div>

      <section className="card" style={{ marginTop: "var(--space-4)" }}>
        <div className="card-header">
          <div>
            <h2 className="card-title">Payout history</h2>
            <p className="card-subtitle">Bank transfers are processed on the 15th</p>
          </div>
          <span className="badge badge-neutral">{payouts.length} payouts</span>
        </div>
        <div className="table-wrap" style={{ border: 0, borderRadius: 0, marginTop: 12 }}>
          <table className="table">
            <thead>
              <tr>
                <th>Payout</th>
                <th>Date</th>
                <th>Method</th>
                <th className="num">Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {payouts.map((payout) => (
                <tr key={payout.id}>
                  <td><span className="cell-strong">{payout.id}</span></td>
                  <td>{formatDate(payout.date)}</td>
                  <td>{payout.method}</td>
                  <td className="num">{formatCurrency(payout.amount)}</td>
                  <td>
                    <StatusBadge status={payout.status === "paid" ? "paid" : "pending"} label={payout.status === "paid" ? "Paid" : "Scheduled"} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="grid grid-3" style={{ marginTop: "var(--space-4)" }}>
        <div className="card">
          <div className="card-body">
            <span className="stat-icon" style={{ background: "var(--accent-soft)", color: "var(--accent-strong)" }}>
              <Landmark aria-hidden="true" />
            </span>
            <p style={{ fontWeight: 600, fontSize: 13, marginTop: 10 }}>Payout method</p>
            <p style={{ fontSize: 11, color: "var(--ink-2)", marginTop: 2 }}>SEB · •••• 8841 · Sweden</p>
            <button type="button" className="btn btn-secondary btn-sm" style={{ marginTop: 10 }} onClick={() => push({ tone: "info", title: "Payout settings", description: "Bank details are locked in this demo." })}>
              Manage method
            </button>
          </div>
        </div>
        <div className="card">
          <div className="card-body">
            <span className="stat-icon" style={{ background: "var(--warning-soft)", color: "var(--warning)" }}>
              <CreditCard aria-hidden="true" />
            </span>
            <p style={{ fontWeight: 600, fontSize: 13, marginTop: 10 }}>Tax documents</p>
            <p style={{ fontSize: 11, color: "var(--ink-2)", marginTop: 2 }}>2026 annual summary is not issued yet.</p>
            <button type="button" className="btn btn-secondary btn-sm" style={{ marginTop: 10 }} onClick={() => push({ tone: "info", title: "Tax summary", description: "Available after the first payout in January." })}>
              View documents
            </button>
          </div>
        </div>
        <div className="card">
          <div className="card-body">
            <span className="stat-icon" style={{ background: "var(--primary-soft)", color: "var(--primary)" }}>
              <Wallet aria-hidden="true" />
            </span>
            <p style={{ fontWeight: 600, fontSize: 13, marginTop: 10 }}>Revenue share</p>
            <p style={{ fontSize: 11, color: "var(--ink-2)", marginTop: 2 }}>80% instructor · 20% platform and processing.</p>
            <a className="btn btn-secondary btn-sm" style={{ marginTop: 10 }} href="/instructor/profile">
              View creator terms
            </a>
          </div>
        </div>
      </div>

      <Modal
        open={payoutOpen}
        onClose={() => setPayoutOpen(false)}
        title="Request a payout"
        description="Demonstration only: no transfer is initiated and no bank details are stored."
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setPayoutOpen(false)}>
              Cancel
            </button>
            <button type="button" className="btn btn-primary" onClick={requestPayout}>
              Request {formatCurrency((Number(amount) || 0) / PKR_PER_USD)}
            </button>
          </>
        }
      >
        <div className="stack">
          <div className="field">
            <label className="label" htmlFor="payout-amount">Amount (PKR)</label>
            <input id="payout-amount" className="input" type="number" value={amount} onChange={(event) => setAmount(event.target.value)} max={Math.round(earningsSummary.available * PKR_PER_USD)} />
            <p className="hint">Available: {formatCurrency(earningsSummary.available)} · Minimum {formatCurrency(100)}</p>
          </div>
          <div className="field">
            <label className="label" htmlFor="payout-method">Payout method</label>
            <select id="payout-method" className="select" value={method} onChange={(event) => setMethod(event.target.value)}>
              <option>Bank transfer · SEB</option>
              <option>PayPal · zara.siddiqui@eduvance.pk</option>
            </select>
          </div>
          <div className="panel" style={{ fontSize: 11, color: "var(--ink-2)", lineHeight: 1.6 }}>
            Requests are reviewed within one business day and usually arrive within three. A 1% transfer
            fee is deducted by the provider.
          </div>
        </div>
      </Modal>
    </>
  );
}
