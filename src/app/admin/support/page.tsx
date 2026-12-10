"use client";

import { useMemo, useState } from "react";
import { Check, Inbox, Search, Send } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Avatar } from "@/components/ui/Avatar";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { EmptyState } from "@/components/ui/Feedback";
import { Drawer } from "@/components/ui/Overlays";
import { formatDate } from "@/lib/utils";
import { useToastStore } from "@/store/useToastStore";
import { adminTeam, initialSupportTickets, type SupportTicket, type TicketMessage } from "@/features/admin/data";

const priorityTone: Record<string, string> = {
  Urgent: "badge-danger",
  High: "badge-warning",
  Normal: "badge-neutral",
  Low: "badge-outline",
};

const statusTone = (status: string) => (status === "open" ? "info" : status === "pending" ? "warning" : "success");

export default function AdminSupportPage() {
  const push = useToastStore((state) => state.push);
  const [tickets, setTickets] = useState<SupportTicket[]>(() =>
    initialSupportTickets.map((ticket) => ({ ...ticket, messages: ticket.messages.map((message) => ({ ...message })) })),
  );
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [priority, setPriority] = useState("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [reply, setReply] = useState("");
  const [internalNote, setInternalNote] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tickets.filter(
      (ticket) =>
        (status === "all" || ticket.status === status) &&
        (priority === "all" || ticket.priority === priority) &&
        (!q ||
          [ticket.id, ticket.subject, ticket.requester, ticket.email, ticket.category].some((value) =>
            value.toLowerCase().includes(q),
          )),
    );
  }, [tickets, query, status, priority]);

  const selected = tickets.find((ticket) => ticket.id === selectedId) ?? null;
  const open = tickets.filter((ticket) => ticket.status === "open").length;
  const awaiting = tickets.filter((ticket) => ticket.status === "pending").length;
  const urgent = tickets.filter((ticket) => ticket.priority === "Urgent" && ticket.status !== "resolved").length;
  const resolved = tickets.filter((ticket) => ticket.status === "resolved").length;

  const patchTicket = (id: string, patch: Partial<SupportTicket>, title: string, description: string, tone: "success" | "info" | "warning" = "success") => {
    setTickets((prev) => prev.map((ticket) => (ticket.id === id ? { ...ticket, ...patch } : ticket)));
    push({ title, description, tone });
  };

  const sendReply = () => {
    if (!selected) return;
    if (reply.trim().length < 3) {
      push({ title: "Reply is too short", description: "Write at least a few words.", tone: "warning" });
      return;
    }
    const message: TicketMessage = {
      id: `msg-${Date.now()}`,
      author: "Mehwish Baig",
      role: internalNote ? "Note" : "Support",
      body: reply.trim(),
      time: "Just now",
    };
    setTickets((prev) =>
      prev.map((ticket) =>
        ticket.id === selected.id
          ? {
              ...ticket,
              messages: [...ticket.messages, message],
              updated: "Just now",
              status: internalNote ? ticket.status : "pending",
            }
          : ticket,
      ),
    );
    setReply("");
    setInternalNote(false);
    push({
      title: internalNote ? "Internal note added" : "Reply sent",
      description: internalNote ? "Only staff can see notes." : `The customer was emailed about ${selected.id}.`,
      tone: "success",
    });
  };

  return (
    <>
      <PageHeader
        title="Support"
        description="Ticket queue, conversations, and ownership. Median first response this week is 42 minutes."
      />

      <div className="queue-pulse" aria-label="Support queue summary">
        <span>
          <i className="status-dot" aria-hidden="true" /> {open} open
        </span>
        <span>{awaiting} awaiting customer</span>
        <span className="is-urgent">{urgent} urgent</span>
        <span>{resolved} resolved</span>
        <span className="admin-meta" style={{ marginLeft: "auto" }}>
          SLA target · first reply 4h
        </span>
      </div>

      <div className="table-wrap">
        <div className="table-toolbar">
          <div className="group">
            <div className="input-wrap search">
              <Search aria-hidden="true" />
              <input
                className="input"
                type="search"
                placeholder="Search ticket, requester, topic…"
                aria-label="Search support tickets"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </div>
            <select className="select" aria-label="Filter by status" value={status} onChange={(event) => setStatus(event.target.value)}>
              <option value="all">Any status</option>
              <option value="open">Open</option>
              <option value="pending">Pending</option>
              <option value="resolved">Resolved</option>
            </select>
            <select className="select" aria-label="Filter by priority" value={priority} onChange={(event) => setPriority(event.target.value)}>
              <option value="all">Any priority</option>
              <option value="Urgent">Urgent</option>
              <option value="High">High</option>
              <option value="Normal">Normal</option>
              <option value="Low">Low</option>
            </select>
            {query || status !== "all" || priority !== "all" ? (
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => {
                  setQuery("");
                  setStatus("all");
                  setPriority("all");
                }}
              >
                Reset
              </button>
            ) : null}
          </div>
          <span className="admin-meta">{filtered.length} conversations</span>
        </div>

        <table className="table">
          <thead>
            <tr>
              <th>Ticket</th>
              <th>Requester</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Assignee</th>
              <th className="num">Msgs</th>
              <th>Updated</th>
              <th style={{ textAlign: "right" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((ticket) => (
              <tr key={ticket.id}>
                <td>
                  <button type="button" className="cell-title person-btn" onClick={() => setSelectedId(ticket.id)}>
                    <strong>{ticket.subject}</strong>
                    <span className="mono">
                      {ticket.id} · {ticket.category}
                    </span>
                  </button>
                </td>
                <td>
                  <span className="cell-person">
                    <Avatar name={ticket.requester} size="sm" />
                    <span className="who">
                      <strong>{ticket.requester}</strong>
                      <span>{ticket.email}</span>
                    </span>
                  </span>
                </td>
                <td>
                  <span className={`badge ${priorityTone[ticket.priority]}`}>{ticket.priority}</span>
                </td>
                <td>
                  <StatusBadge status={ticket.status} tone={statusTone(ticket.status) as "info" | "warning" | "success"} />
                </td>
                <td>{ticket.assignee}</td>
                <td className="num">{ticket.messages.filter((message) => message.role !== "Note").length}</td>
                <td className="tabular">{ticket.updated}</td>
                <td>
                  <div className="actions">
                    <button type="button" className="btn btn-secondary btn-sm" onClick={() => setSelectedId(ticket.id)}>
                      Open
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {!filtered.length ? (
              <tr>
                <td colSpan={8}>
                  <EmptyState
                    icon={<Inbox aria-hidden="true" />}
                    title="No tickets match"
                    description="Try another status or priority. Resolved tickets stay searchable."
                    action={
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => {
                          setQuery("");
                          setStatus("all");
                          setPriority("all");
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
            {filtered.length} of {tickets.length} tickets
          </span>
          <span className="admin-meta">Oldest open · {formatDate("2026-12-06")}</span>
        </div>
      </div>

      <Drawer
        open={Boolean(selected)}
        onClose={() => setSelectedId(null)}
        title={selected ? selected.subject : "Ticket"}
        footer={
          selected ? (
            <>
              {selected.status !== "resolved" ? (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() =>
                    patchTicket(selected.id, { status: "resolved" }, "Ticket resolved", `${selected.id} · ${selected.requester} was notified.`)
                  }
                >
                  <Check aria-hidden="true" /> Mark resolved
                </button>
              ) : (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => patchTicket(selected.id, { status: "open" }, "Ticket reopened", `${selected.id} is back in the queue.`, "info")}
                >
                  Reopen ticket
                </button>
              )}
            </>
          ) : null
        }
      >
        {selected ? (
          <>
            <div className="admin-row">
              <span className="mono" style={{ fontSize: "var(--text-xs)", color: "var(--ink-3)" }}>
                {selected.id}
              </span>
              <div className="badge-row">
                <span className={`badge ${priorityTone[selected.priority]}`}>{selected.priority}</span>
                <StatusBadge status={selected.status} tone={statusTone(selected.status) as "info" | "warning" | "success"} />
              </div>
            </div>

            <div className="panel" style={{ marginTop: "var(--space-3)", display: "flex", gap: "var(--space-3)", alignItems: "center" }}>
              <Avatar name={selected.requester} />
              <div style={{ minWidth: 0 }}>
                <p style={{ fontSize: "var(--text-sm)", fontWeight: 600, color: "var(--ink)" }}>{selected.requester}</p>
                <p className="admin-meta">{selected.email}</p>
              </div>
              <span className="badge badge-outline" style={{ marginLeft: "auto" }}>
                {selected.category}
              </span>
            </div>

            <div className="field-row" style={{ marginTop: "var(--space-4)" }}>
              <div className="field">
                <label className="label" htmlFor="ticket-status">
                  Status
                </label>
                <select
                  id="ticket-status"
                  className="select"
                  value={selected.status}
                  onChange={(event) =>
                    patchTicket(
                      selected.id,
                      { status: event.target.value as SupportTicket["status"] },
                      "Ticket status changed",
                      `${selected.id} is now ${event.target.value}.`,
                      "info",
                    )
                  }
                >
                  <option value="open">Open</option>
                  <option value="pending">Pending customer</option>
                  <option value="resolved">Resolved</option>
                </select>
              </div>
              <div className="field">
                <label className="label" htmlFor="ticket-assignee">
                  Assigned to
                </label>
                <select
                  id="ticket-assignee"
                  className="select"
                  value={selected.assignee}
                  onChange={(event) =>
                    patchTicket(selected.id, { assignee: event.target.value }, "Assignee updated", `${event.target.value} owns ${selected.id}.`, "info")
                  }
                >
                  {adminTeam.map((member) => (
                    <option key={member.id} value={member.name}>
                      {member.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="drawer-section">
              <p className="drawer-section-title">Conversation</p>
              <div className="thread">
                {selected.messages.map((message) => (
                  <div
                    className={`thread-msg${message.role === "Support" ? " is-staff" : ""}${message.role === "Note" ? " is-note" : ""}`}
                    key={message.id}
                  >
                    <div className="thread-meta">
                      <span>
                        {message.author} · {message.role}
                      </span>
                      <span>{message.time}</span>
                    </div>
                    <p>{message.body}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="thread-reply">
              <label className="label" htmlFor="ticket-reply">
                {internalNote ? "Internal note" : "Reply to the customer"}
              </label>
              <textarea
                id="ticket-reply"
                className="textarea"
                style={{ minHeight: 96 }}
                value={reply}
                onChange={(event) => setReply(event.target.value)}
                placeholder={internalNote ? "Context for the next agent…" : "Write a clear, kind reply…"}
              />
              <div className="admin-row">
                <label className="check">
                  <input type="checkbox" checked={internalNote} onChange={(event) => setInternalNote(event.target.checked)} />
                  <span>Internal note (not sent)</span>
                </label>
                <button type="button" className="btn btn-primary btn-sm" onClick={sendReply} disabled={!reply.trim()}>
                  <Send aria-hidden="true" /> {internalNote ? "Add note" : "Send reply"}
                </button>
              </div>
            </div>

            <div className="drawer-section">
              <p className="drawer-section-title">Ticket metadata</p>
              <dl className="kv-list">
                <div className="kv-row">
                  <dt>Created</dt>
                  <dd>{formatDate(selected.created)}</dd>
                </div>
                <div className="kv-row">
                  <dt>Last update</dt>
                  <dd>{selected.updated}</dd>
                </div>
                <div className="kv-row">
                  <dt>Channel</dt>
                  <dd>In-app support form</dd>
                </div>
                <div className="kv-row">
                  <dt>Customer plan</dt>
                  <dd>{selected.requester === "Iqra Bibi" ? "Institution" : "Plus"}</dd>
                </div>
              </dl>
            </div>
          </>
        ) : null}
      </Drawer>
    </>
  );
}
