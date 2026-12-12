"use client";

import { useMemo, useState, type CSSProperties } from "react";
import {
  AlertTriangle,
  Copy,
  CreditCard,
  Download,
  Eye,
  RefreshCw,
  Search,
  Undo2,
  Wallet,
} from "lucide-react";
import type { Transaction } from "@/types";
import { PageHeader } from "@/components/ui/PageHeader";
import { Avatar } from "@/components/ui/Avatar";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { EmptyState } from "@/components/ui/Feedback";
import { Drawer, Modal } from "@/components/ui/Overlays";
import { RowMenu } from "@/components/admin/RowMenu";
import { DonutBreakdown } from "@/components/charts/DonutBreakdown";
import { downloadCsv, formatCurrency, formatDate } from "@/lib/utils";
import { useToastStore } from "@/store/useToastStore";
import { transactions } from "@/data/transactions";

const methods = ["Card", "PayPal", "Bank transfer", "Institution invoice"] as const;

export default function AdminPaymentsPage() {
  const push = useToastStore((state) => state.push);
  const [rows, setRows] = useState<Transaction[]>(() => transactions.map((row) => ({ ...row })));
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [method, setMethod] = useState("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [refundId, setRefundId] = useState<string | null>(null);
  const [refundReason, setRefundReason] = useState("");
  const [refundNote, setRefundNote] = useState("");
  const [refundConfirmed, setRefundConfirmed] = useState(false);
  const [refundError, setRefundError] = useState("");

  const paid = rows.filter((row) => row.status === "paid");
  const pending = rows.filter((row) => row.status === "pending");
  const refunded = rows.filter((row) => row.status === "refunded");
  const failed = rows.filter((row) => row.status === "failed");
  const sum = (items: Transaction[]) => items.reduce((total, item) => total + item.amount, 0);
  const gross = sum(paid);
  const pendingTotal = sum(pending);
  const refundedTotal = sum(refunded);
  const average = paid.length ? gross / paid.length : 0;

  const methodData = useMemo(
    () =>
      methods.map((name, index) => ({
        name,
        value: sum(paid.filter((row) => row.method === name)),
        colorIndex: index,
      })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [rows],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter(
      (row) =>
        (status === "all" || row.status === status) &&
        (method === "all" || row.method === method) &&
        (!q ||
          [row.id, row.invoice, row.student, row.email, row.course].some((value) => value.toLowerCase().includes(q))),
    );
  }, [rows, query, status, method]);

  const selected = rows.find((row) => row.id === selectedId) ?? null;
  const refundTarget = rows.find((row) => row.id === refundId) ?? null;

  const openRefund = (row: Transaction) => {
    setRefundId(row.id);
    setRefundReason("");
    setRefundNote("");
    setRefundConfirmed(false);
    setRefundError("");
  };

  const confirmRefund = () => {
    if (!refundTarget) return;
    if (!refundReason) {
      setRefundError("Choose a reason for the refund.");
      return;
    }
    if (refundReason === "Other" && refundNote.trim().length < 8) {
      setRefundError("Add a short note explaining the refund.");
      return;
    }
    if (!refundConfirmed) {
      setRefundError("Confirm that you understand the refund is final.");
      return;
    }
    setRows((prev) => prev.map((row) => (row.id === refundTarget.id ? { ...row, status: "refunded" as const } : row)));
    push({
      title: "Refund issued",
      description: `${formatCurrency(refundTarget.amount)} returned to ${refundTarget.student}.`,
      tone: "warning",
    });
    setRefundId(null);
    if (selectedId === refundTarget.id) setSelectedId(null);
  };

  const retryCharge = (row: Transaction) => {
    setRows((prev) => prev.map((item) => (item.id === row.id ? { ...item, status: "paid" as const } : item)));
    push({
      title: "Charge retried",
      description: `${formatCurrency(row.amount)} collected from ${row.student}.`,
      tone: "success",
    });
  };

  const copyInvoice = async (row: Transaction) => {
    try {
      await navigator.clipboard.writeText(row.invoice);
      push({ title: "Invoice copied", description: row.invoice, tone: "success" });
    } catch {
      push({ title: "Could not copy", description: "Clipboard access was blocked by the browser.", tone: "danger" });
    }
  };

  const exportCsv = () => {
    downloadCsv(
      "eduvance-payments.csv",
      filtered.map((row) => ({
        Transaction: row.id,
        Invoice: row.invoice,
        Student: row.student,
        Email: row.email,
        Course: row.course,
        Method: row.method,
        Amount: row.amount,
        Status: row.status,
        Date: row.date,
      })),
    );
    push({ title: "Payments exported", description: `${filtered.length} transactions downloaded.`, tone: "success" });
  };

  return (
    <>
      <PageHeader
        title="Payments"
        description="Recent transactions, settlement health, and refunds. Amounts are shown in PKR."
        actions={
          <button type="button" className="btn btn-secondary" onClick={exportCsv} disabled={!filtered.length}>
            <Download aria-hidden="true" /> Export CSV
          </button>
        }
      />

      <div className="admin-kpi-strip" style={{ marginBottom: "var(--space-5)" }}>
        <div className="admin-kpi">
          <span>Processed · recent</span>
          <strong className="mono">{formatCurrency(gross)}</strong>
          <small>{paid.length} captured payments</small>
        </div>
        <div className="admin-kpi">
          <span>Awaiting settlement</span>
          <strong className="mono">{formatCurrency(pendingTotal)}</strong>
          <small>{pending.length} pending invoice{pending.length === 1 ? "" : "s"}</small>
        </div>
        <div className="admin-kpi">
          <span>Refunded</span>
          <strong className="mono">{formatCurrency(refundedTotal)}</strong>
          <small>{refunded.length} refunds in view</small>
        </div>
        <div className="admin-kpi">
          <span>Average order</span>
          <strong className="mono">{formatCurrency(average)}</strong>
          <small>Across captured payments</small>
        </div>
      </div>

      <div className="split-main-aside">
        <div className="table-wrap">
          <div className="table-toolbar">
            <div className="group">
              <div className="input-wrap search">
                <Search aria-hidden="true" />
                <input
                  className="input"
                  type="search"
                  placeholder="Search student, course, invoice…"
                  aria-label="Search payments"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
              </div>
              <select className="select" aria-label="Filter by status" value={status} onChange={(event) => setStatus(event.target.value)}>
                <option value="all">Any status</option>
                <option value="paid">Paid</option>
                <option value="pending">Pending</option>
                <option value="refunded">Refunded</option>
                <option value="failed">Failed</option>
              </select>
              <select className="select" aria-label="Filter by method" value={method} onChange={(event) => setMethod(event.target.value)}>
                <option value="all">Any method</option>
                {methods.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              {query || status !== "all" || method !== "all" ? (
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => {
                    setQuery("");
                    setStatus("all");
                    setMethod("all");
                  }}
                >
                  Reset
                </button>
              ) : null}
            </div>
            <span className="admin-meta">{filtered.length} transactions</span>
          </div>

          <table className="table">
            <thead>
              <tr>
                <th>Transaction</th>
                <th>Student</th>
                <th>Course</th>
                <th>Method</th>
                <th className="num">Amount</th>
                <th>Status</th>
                <th>Date</th>
                <th style={{ textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((row) => (
                <tr key={row.id}>
                  <td>
                    <span className="cell-title">
                      <strong className="mono">{row.id}</strong>
                      <span className="mono">{row.invoice}</span>
                    </span>
                  </td>
                  <td>
                    <button type="button" className="cell-person person-btn" onClick={() => setSelectedId(row.id)}>
                      <Avatar name={row.student} size="sm" />
                      <span className="who">
                        <strong>{row.student}</strong>
                        <span>{row.email}</span>
                      </span>
                    </button>
                  </td>
                  <td style={{ maxWidth: 220 }}>{row.course}</td>
                  <td>
                    <span className="badge badge-outline">{row.method}</span>
                  </td>
                  <td className="num mono">{formatCurrency(row.amount)}</td>
                  <td>
                    <StatusBadge status={row.status} />
                  </td>
                  <td className="tabular">{formatDate(row.date)}</td>
                  <td>
                    <div className="actions">
                      <RowMenu
                        label={`Actions for ${row.invoice}`}
                        actions={[
                          { label: "View receipt", icon: Eye, onSelect: () => setSelectedId(row.id) },
                          ...(row.status === "paid"
                            ? [{ label: "Refund payment", icon: Undo2, danger: true, onSelect: () => openRefund(row) }]
                            : []),
                          ...(row.status === "failed"
                            ? [{ label: "Retry charge", icon: RefreshCw, onSelect: () => retryCharge(row) }]
                            : []),
                          { label: "Copy invoice ID", icon: Copy, onSelect: () => void copyInvoice(row) },
                          {
                            label: "Export transaction",
                            icon: Download,
                            onSelect: () => {
                              downloadCsv(`eduvance-${row.invoice}.csv`, [
                                {
                                  Invoice: row.invoice,
                                  Transaction: row.id,
                                  Student: row.student,
                                  Course: row.course,
                                  Amount: row.amount,
                                  Status: row.status,
                                  Date: row.date,
                                },
                              ]);
                              push({ title: "Transaction exported", description: row.invoice, tone: "success" });
                            },
                          },
                        ]}
                      />
                    </div>
                  </td>
                </tr>
              ))}
              {!filtered.length ? (
                <tr>
                  <td colSpan={8}>
                    <EmptyState
                      icon={<CreditCard aria-hidden="true" />}
                      title="No transactions match"
                      description="Try another status or payment method, or clear the search."
                      action={
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          onClick={() => {
                            setQuery("");
                            setStatus("all");
                            setMethod("all");
                          }}
                        >
                          Clear filters
                        </button>
                      }
                    />
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>

          <div className="table-meta">
            <span>
              {filtered.length} of {rows.length} transactions · {formatCurrency(filtered.reduce((total, row) => total + row.amount, 0))} in view
            </span>
            <span className="admin-meta">Fees are netted at settlement</span>
          </div>
        </div>

        <div className="admin-stack">
          <div className="card">
            <div className="card-header">
              <div>
                <h2 className="card-title">Revenue mix</h2>
                <p className="card-subtitle">Captured payments by method</p>
              </div>
            </div>
            <div className="card-body">
              <DonutBreakdown
                data={methodData}
                centerValue={formatCurrency(gross)}
                centerLabel="collected"
                height={190}
                innerRadius={54}
                outerRadius={74}
                valueKind="currency"
              />
              <div className="legend-list">
                {methodData.map((entry, index) => (
                  <div className="legend-row" key={entry.name}>
                    <i style={{ "--swatch": `var(--chart-${index + 1})` } as CSSProperties} />
                    <span>{entry.name}</span>
                    <strong className="tabular">{formatCurrency(entry.value)}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <div>
                <h2 className="card-title">Settlement</h2>
                <p className="card-subtitle">Next payout December 15</p>
              </div>
              <Wallet size={16} aria-hidden="true" style={{ color: "var(--ink-3)" }} />
            </div>
            <div className="card-body">
              <p className="chart-total mono">{formatCurrency(gross)}</p>
              <p className="admin-meta" style={{ marginTop: 2 }}>
                Available balance · 2 instructors
              </p>
              <button
                type="button"
                className="btn btn-primary btn-sm btn-block"
                style={{ marginTop: "var(--space-3)" }}
                onClick={() =>
                  push({ title: "Payout requested", description: `${formatCurrency(gross)} queued for the December 15 batch.`, tone: "success" })
                }
              >
                Request payout
              </button>
              <p className="hint" style={{ marginTop: "var(--space-2)" }}>
                The payment provider is reporting delays. Payouts may take an extra business day.
              </p>
            </div>
          </div>

          {failed.length ? (
            <div className="card" style={{ borderColor: "color-mix(in srgb, var(--danger) 30%, var(--border))" }}>
              <div className="card-body" style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
                <p style={{ display: "flex", alignItems: "center", gap: 6, fontSize: "var(--text-sm)", fontWeight: 600, color: "var(--ink)" }}>
                  <AlertTriangle size={15} aria-hidden="true" style={{ color: "var(--danger)" }} />
                  {failed.length} failed charge{failed.length === 1 ? "" : "s"}
                </p>
                <p className="admin-meta">
                  {failed[0].student} · {formatCurrency(failed[0].amount)} · {formatDate(failed[0].date)}
                </p>
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => retryCharge(failed[0])}>
                  <RefreshCw aria-hidden="true" /> Retry charge
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      {/* Receipt drawer */}
      <Drawer
        open={Boolean(selected)}
        onClose={() => setSelectedId(null)}
        title="Payment receipt"
        footer={
          selected ? (
            <>
              <button type="button" className="btn btn-secondary" onClick={() => setSelectedId(null)}>
                Close
              </button>
              {selected.status === "paid" ? (
                <button type="button" className="btn btn-danger-soft" onClick={() => openRefund(selected)}>
                  <Undo2 aria-hidden="true" /> Refund
                </button>
              ) : null}
              {selected.status === "failed" ? (
                <button type="button" className="btn btn-primary" onClick={() => retryCharge(selected)}>
                  <RefreshCw aria-hidden="true" /> Retry charge
                </button>
              ) : null}
            </>
          ) : null
        }
      >
        {selected ? (
          <>
            <div className="drawer-profile">
              <Avatar name={selected.student} size="lg" />
              <div className="who">
                <strong>{selected.student}</strong>
                <span>{selected.email}</span>
                <div className="badge-row" style={{ marginTop: 6 }}>
                  <StatusBadge status={selected.status} />
                  <span className="badge badge-outline">{selected.method}</span>
                </div>
              </div>
            </div>

            <div className="panel">
              <p className="admin-meta">Course</p>
              <p style={{ fontSize: "var(--text-sm)", fontWeight: 600, color: "var(--ink)", marginTop: 2 }}>{selected.course}</p>
            </div>

            <dl className="kv-list" style={{ marginTop: "var(--space-4)" }}>
              <div className="kv-row">
                <dt>Invoice</dt>
                <dd className="mono">{selected.invoice}</dd>
              </div>
              <div className="kv-row">
                <dt>Transaction</dt>
                <dd className="mono">{selected.id}</dd>
              </div>
              <div className="kv-row">
                <dt>Date</dt>
                <dd>{formatDate(selected.date)}</dd>
              </div>
              <div className="kv-row">
                <dt>Method</dt>
                <dd>{selected.method}</dd>
              </div>
            </dl>

            <div className="drawer-section">
              <p className="drawer-section-title">Amount</p>
              <div className="receipt-row">
                <span>Course price</span>
                <span className="mono">{formatCurrency(selected.amount)}</span>
              </div>
              <div className="receipt-row">
                <span>Processing fee (est.)</span>
                <span className="mono">-{formatCurrency(selected.amount * 0.029 + 0.3)}</span>
              </div>
              <div className="receipt-row">
                <span>Tax</span>
                <span className="mono">{formatCurrency(0)}</span>
              </div>
              <div className="receipt-row total">
                <span>Total charged</span>
                <span className="mono">{formatCurrency(selected.amount)}</span>
              </div>
            </div>

            <div className="drawer-section">
              <p className="drawer-section-title">Timeline</p>
              <div className="timeline">
                <div className="timeline-item is-current">
                  <strong>{selected.status === "paid" ? "Payment captured" : `Payment ${selected.status}`}</strong>
                  <span>{formatDate(selected.date)}</span>
                </div>
                <div className="timeline-item">
                  <strong>Authorization approved</strong>
                  <span>{selected.method} · same day</span>
                </div>
                <div className="timeline-item">
                  <strong>Invoice issued</strong>
                  <span className="mono">{selected.invoice}</span>
                </div>
              </div>
            </div>
          </>
        ) : null}
      </Drawer>

      {/* Refund flow */}
      <Modal
        open={Boolean(refundTarget)}
        onClose={() => setRefundId(null)}
        title="Refund this payment?"
        description={refundTarget ? `${formatCurrency(refundTarget.amount)} to ${refundTarget.student} · ${refundTarget.invoice}` : undefined}
        footer={
          <>
            <button type="button" className="btn btn-secondary" onClick={() => setRefundId(null)}>
              Cancel
            </button>
            <button type="button" className="btn btn-danger" onClick={confirmRefund}>
              Refund {refundTarget ? formatCurrency(refundTarget.amount) : ""}
            </button>
          </>
        }
      >
        {refundTarget ? (
          <>
            <div className="panel" style={{ display: "flex", gap: "var(--space-3)", alignItems: "center" }}>
              <Avatar name={refundTarget.student} />
              <div style={{ minWidth: 0 }}>
                <p style={{ fontSize: "var(--text-sm)", fontWeight: 600, color: "var(--ink)" }}>{refundTarget.student}</p>
                <p className="admin-meta">
                  {refundTarget.course} · {refundTarget.method}
                </p>
              </div>
              <strong className="mono" style={{ marginLeft: "auto", color: "var(--ink)" }}>
                {formatCurrency(refundTarget.amount)}
              </strong>
            </div>

            <div className="field" style={{ marginTop: "var(--space-4)" }}>
              <label className="label" htmlFor="refund-reason">
                Reason
              </label>
              <select
                id="refund-reason"
                className="select"
                value={refundReason}
                onChange={(event) => {
                  setRefundReason(event.target.value);
                  setRefundError("");
                }}
              >
                <option value="">Choose a reason…</option>
                <option value="Duplicate charge">Duplicate charge</option>
                <option value="Course not as described">Course not as described</option>
                <option value="Accidental purchase">Accidental purchase</option>
                <option value="Access problem">Access problem</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="field" style={{ marginTop: "var(--space-3)" }}>
              <label className="label" htmlFor="refund-note">
                Internal note <span className="optional">(required for Other)</span>
              </label>
              <textarea
                id="refund-note"
                className="textarea"
                value={refundNote}
                onChange={(event) => {
                  setRefundNote(event.target.value);
                  setRefundError("");
                }}
                placeholder="What did you verify before refunding?"
              />
            </div>

            <label className="check" style={{ marginTop: "var(--space-3)" }}>
              <input
                type="checkbox"
                checked={refundConfirmed}
                onChange={(event) => {
                  setRefundConfirmed(event.target.checked);
                  setRefundError("");
                }}
              />
              <span>I understand the refund is final and removes access to the course.</span>
            </label>

            {refundError ? (
              <p className="error-text" style={{ marginTop: "var(--space-2)" }}>
                {refundError}
              </p>
            ) : null}
          </>
        ) : null}
      </Modal>
    </>
  );
}
