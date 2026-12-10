"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Bell,
  BellOff,
  ChevronLeft,
  MessageSquarePlus,
  MessagesSquare,
  Search,
  Send,
} from "lucide-react";
import type { Conversation } from "@/types";
import { useToastStore } from "@/store/useToastStore";
import { Avatar } from "@/components/ui/Avatar";
import { Modal } from "@/components/ui/Overlays";
import { PageHeader } from "@/components/ui/PageHeader";

const initialConversations: Conversation[] = [
  {
    id: "sc-1",
    name: "Sana Yousaf",
    role: "Student · Design Systems",
    initials: "SY",
    accent: "#235C46",
    lastMessage: "That makes sense. I'll redo the naming section tonight.",
    time: "09:42",
    unread: 2,
    messages: [
      { id: "m1", from: "them", body: "Hi Zara, quick question about the token audit. Should spacing and radius live in the same group?", time: "09:12" },
      { id: "m2", from: "me", body: "Group by the decision your team makes, not by the CSS property. If you change them together, keep them together.", time: "09:18" },
      { id: "m3", from: "them", body: "That makes sense. I'll redo the naming section tonight.", time: "09:42" },
    ],
  },
  {
    id: "sc-2",
    name: "Hamza Sheikh",
    role: "Student · Design Systems",
    initials: "HS",
    accent: "#6F8F6E",
    lastMessage: "Is the live critique recorded?",
    time: "Yesterday",
    unread: 0,
    messages: [
      { id: "m1", from: "them", body: "Is the live critique recorded?", time: "Yesterday 16:02" },
      { id: "m2", from: "me", body: "Yes, recordings land in the course resources within a day. The Q&A is included.", time: "Yesterday 16:10" },
    ],
  },
  {
    id: "sc-3",
    name: "Ali Hamza",
    role: "Student · Design Systems",
    initials: "AH",
    accent: "#8F6418",
    lastMessage: "Submitted the revised audit. Thank you for the notes.",
    time: "Mon",
    unread: 1,
    messages: [
      { id: "m1", from: "me", body: "Ali, your inventory was thorough. Tighten the section on duplicated patterns and resubmit when you can.", time: "Mon 10:20" },
      { id: "m2", from: "them", body: "Submitted the revised audit. Thank you for the notes.", time: "Mon 18:44" },
    ],
  },
  {
    id: "sc-4",
    name: "Design Systems Cohort",
    role: "Group · 28 members",
    initials: "DS",
    accent: "#5B7D96",
    lastMessage: "Iqra: I can share the inventory template tonight.",
    time: "Mon",
    unread: 0,
    messages: [
      { id: "m1", from: "them", body: "Iqra: Anyone else find the audit section harder than expected?", time: "Mon 17:10" },
      { id: "m2", from: "me", body: "That is normal. The hard part is deciding what counts as a duplicate. Bring your examples Thursday.", time: "Mon 17:16" },
      { id: "m3", from: "them", body: "Iqra: I can share the inventory template tonight.", time: "Mon 17:20" },
    ],
  },
  {
    id: "sc-5",
    name: "Eduvance Support",
    role: "Platform support",
    initials: "ES",
    accent: "#AC3F3A",
    lastMessage: "Payout settings updated on our side.",
    time: "Fri",
    unread: 0,
    messages: [
      { id: "m1", from: "me", body: "My December payout shows as scheduled but the bank shows nothing. Is that expected?", time: "Fri 09:05" },
      { id: "m2", from: "them", body: "Yes, scheduled payouts clear on the 15th. Nothing is wrong.", time: "Fri 09:30" },
      { id: "m3", from: "them", body: "Payout settings updated on our side.", time: "Fri 09:32" },
    ],
  },
];

export default function InstructorMessagesPage() {
  const push = useToastStore((state) => state.push);
  const [conversations, setConversations] = useState(initialConversations);
  const [selectedId, setSelectedId] = useState<string | null>("sc-1");
  const [query, setQuery] = useState("");
  const [draft, setDraft] = useState("");
  const [mutedIds, setMutedIds] = useState<string[]>([]);
  const [composeOpen, setComposeOpen] = useState(false);
  const [newRecipient, setNewRecipient] = useState("Sana Yousaf");
  const [newBody, setNewBody] = useState("");
  const bodyRef = useRef<HTMLDivElement>(null);

  const active = conversations.find((conversation) => conversation.id === selectedId) ?? null;
  const totalUnread = conversations.reduce((total, conversation) => total + conversation.unread, 0);

  const filtered = useMemo(
    () =>
      conversations.filter(
        (conversation) =>
          !query.trim() ||
          conversation.name.toLowerCase().includes(query.trim().toLowerCase()) ||
          conversation.lastMessage.toLowerCase().includes(query.trim().toLowerCase()),
      ),
    [conversations, query],
  );

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [active?.messages.length, selectedId]);

  const send = () => {
    if (!draft.trim() || !active) return;
    const message = { id: `msg-${Date.now()}`, from: "me" as const, body: draft.trim(), time: "Just now" };
    setConversations((current) =>
      current.map((conversation) =>
        conversation.id === active.id
          ? { ...conversation, messages: [...conversation.messages, message], lastMessage: draft.trim(), time: "Now" }
          : conversation,
      ),
    );
    setDraft("");
  };

  const activeMuted = active ? mutedIds.includes(active.id) : false;

  return (
    <>
      <PageHeader
        title="Messages"
        description="Student questions, cohort threads, and support. Replies are kept in this browser for the demo."
        actions={
          <button type="button" className="btn btn-primary" onClick={() => setComposeOpen(true)}>
            <MessageSquarePlus aria-hidden="true" /> New message
          </button>
        }
      />

      <div className="messages-shell" data-thread={selectedId ? "open" : "closed"}>
        <aside className="messages-list" aria-label="Conversations">
          <div className="messages-list-head">
            <h2>
              Inbox {totalUnread ? <span className="badge badge-primary">{totalUnread}</span> : null}
            </h2>
            <button type="button" className="btn-icon" onClick={() => setComposeOpen(true)} aria-label="New message">
              <MessageSquarePlus aria-hidden="true" />
            </button>
          </div>
          <div className="input-wrap" style={{ margin: "0 12px 10px" }}>
            <Search aria-hidden="true" />
            <input
              className="input"
              type="search"
              placeholder="Search conversations…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              aria-label="Search conversations"
            />
          </div>
          <div className="conversation-list">
            {filtered.map((conversation) => (
              <button
                key={conversation.id}
                type="button"
                className={`conversation${selectedId === conversation.id ? " is-active" : ""}`}
                onClick={() => {
                  setSelectedId(conversation.id);
                  setConversations((current) =>
                    current.map((item) => (item.id === conversation.id ? { ...item, unread: 0 } : item)),
                  );
                }}
              >
                <Avatar initials={conversation.initials} accent={conversation.accent} size="sm" />
                <span className="conv-main">
                  <span className="conv-top">
                    <strong>{conversation.name}</strong>
                    <time>{conversation.time}</time>
                  </span>
                  <span className="conv-last">{conversation.lastMessage}</span>
                </span>
                {conversation.unread ? <span className="conv-badge">{conversation.unread}</span> : null}
              </button>
            ))}
            {filtered.length === 0 ? (
              <p style={{ fontSize: 11, color: "var(--ink-3)", padding: 16 }}>No conversations match.</p>
            ) : null}
          </div>
        </aside>

        <section className="chat-panel" aria-label="Conversation">
          {active ? (
            <>
              <header className="chat-head">
                <button type="button" className="btn-icon chat-back" onClick={() => setSelectedId(null)} aria-label="Back to conversations">
                  <ChevronLeft aria-hidden="true" />
                </button>
                <Avatar initials={active.initials} accent={active.accent} size="sm" />
                <div style={{ minWidth: 0 }}>
                  <strong>{active.name}</strong>
                  <span>{active.role}</span>
                </div>
                <div style={{ marginLeft: "auto", display: "flex", gap: 2 }}>
                  <button
                    type="button"
                    className="btn-icon"
                    aria-label={activeMuted ? "Unmute conversation" : "Mute conversation"}
                    onClick={() =>
                      setMutedIds((current) =>
                        current.includes(active.id) ? current.filter((id) => id !== active.id) : [...current, active.id],
                      )
                    }
                  >
                    {activeMuted ? <BellOff aria-hidden="true" /> : <Bell aria-hidden="true" />}
                  </button>
                  <button
                    type="button"
                    className="btn-icon"
                    aria-label="Mark conversation unread"
                    onClick={() => {
                      setConversations((current) => current.map((item) => (item.id === active.id ? { ...item, unread: 1 } : item)));
                      push({ tone: "info", title: "Marked unread" });
                    }}
                  >
                    <MessagesSquare aria-hidden="true" />
                  </button>
                </div>
              </header>

              <div className="chat-body" ref={bodyRef}>
                <div className="chat-day">Today</div>
                {active.messages.map((message) => (
                  <div className={`bubble-row${message.from === "me" ? " is-me" : ""}`} key={message.id}>
                    <div className="bubble">
                      {message.body}
                      <time>{message.time}</time>
                    </div>
                  </div>
                ))}
              </div>

              <div className="chat-compose">
                <textarea
                  className="chat-input"
                  placeholder={`Reply to ${active.name.split(" ")[0]}…`}
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" && !event.shiftKey) {
                      event.preventDefault();
                      send();
                    }
                  }}
                  rows={1}
                  aria-label="Message"
                />
                <button type="button" className="btn btn-primary btn-sm" onClick={send} disabled={!draft.trim()} aria-label="Send message">
                  <Send aria-hidden="true" />
                </button>
              </div>
            </>
          ) : (
            <div className="chat-empty">
              <MessagesSquare size={26} aria-hidden="true" />
              <p>Select a conversation</p>
              <span>Student questions and cohort threads appear here.</span>
            </div>
          )}
        </section>
      </div>

      <Modal
        open={composeOpen}
        onClose={() => setComposeOpen(false)}
        title="New message"
        description="Start a thread with a student or cohort."
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setComposeOpen(false)}>
              Cancel
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                if (!newBody.trim()) {
                  push({ tone: "warning", title: "Write something first" });
                  return;
                }
                const id = `sc-${Date.now()}`;
                setConversations((current) => [
                  {
                    id,
                    name: newRecipient,
                    role: "Student · Design Systems",
                    initials: newRecipient.split(" ").map((part) => part[0]).join(""),
                    accent: "#6F8F6E",
                    lastMessage: newBody.trim(),
                    time: "Now",
                    unread: 0,
                    messages: [{ id: "m1", from: "me", body: newBody.trim(), time: "Just now" }],
                  },
                  ...current,
                ]);
                setSelectedId(id);
                setNewBody("");
                setComposeOpen(false);
                push({ tone: "success", title: "Message started", description: newRecipient });
              }}
            >
              <Send aria-hidden="true" /> Send
            </button>
          </>
        }
      >
        <div className="stack">
          <div className="field">
            <label className="label" htmlFor="msg-to">To</label>
            <select id="msg-to" className="select" value={newRecipient} onChange={(event) => setNewRecipient(event.target.value)}>
              <option>Sana Yousaf</option>
              <option>Hamza Sheikh</option>
              <option>Ali Hamza</option>
              <option>Iqra Bibi</option>
              <option>Design Systems Cohort</option>
            </select>
          </div>
          <div className="field">
            <label className="label" htmlFor="msg-body">Message</label>
            <textarea id="msg-body" className="textarea" value={newBody} onChange={(event) => setNewBody(event.target.value)} placeholder="Keep it specific…" />
          </div>
        </div>
      </Modal>

      <p className="hint" style={{ marginTop: 12 }}>
        Messages are local to this demo. In production they route through the platform&apos;s messaging service.{" "}
        <Link href="/instructor/settings" style={{ color: "var(--primary)" }}>
          Notification settings
        </Link>
      </p>
    </>
  );
}
