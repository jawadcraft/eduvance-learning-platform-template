"use client";

import { useMemo, useState } from "react";
import {
  Copy,
  Download,
  Eye,
  KeyRound,
  Search,
  Send,
  UserCheck,
  UserPlus,
  UserRound,
  UserX,
} from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Tabs } from "@/components/ui/Tabs";
import { Avatar } from "@/components/ui/Avatar";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { EmptyState } from "@/components/ui/Feedback";
import { Drawer, Modal } from "@/components/ui/Overlays";
import { RowMenu } from "@/components/admin/RowMenu";
import { AdminPagination, SortHeader } from "@/components/admin/TableBits";
import { downloadCsv, formatDate, initialsOf } from "@/lib/utils";
import { useToastStore } from "@/store/useToastStore";
import { students } from "@/data/students";
import { instructors } from "@/data/instructors";
import { adminTeam } from "@/features/admin/data";

type DirRole = "student" | "instructor" | "admin";
type DirStatus = "active" | "invited" | "suspended";

interface DirectoryUser {
  id: string;
  name: string;
  email: string;
  role: DirRole;
  plan: string;
  status: DirStatus;
  joined: string;
  lastActive: string;
  scope: string;
  signal: string;
  initials: string;
  accent?: string;
}

const roleLabel: Record<DirRole, string> = { student: "Student", instructor: "Instructor", admin: "Admin" };
const activityPool = ["8 minutes ago", "42 minutes ago", "3 hours ago", "Yesterday", "2 days ago", "1 week ago"];

const directory: DirectoryUser[] = [
  ...students.map((student) => ({
    id: student.id,
    name: student.name,
    email: student.email,
    role: "student" as const,
    plan: student.plan,
    status: student.status,
    joined: student.joined,
    lastActive: student.lastActive,
    scope: student.country,
    signal: `${student.coursesEnrolled} courses · ${student.avgScore}% avg score`,
    initials: student.initials,
  })),
  ...instructors.map((instructor, index) => ({
    id: instructor.id,
    name: instructor.name,
    email: `${instructor.slug.split("-").join(".")}@eduvance.com`,
    role: "instructor" as const,
    plan: "Creator",
    status: "active" as const,
    joined: instructor.joined,
    lastActive: activityPool[index % activityPool.length],
    scope: instructor.location,
    signal: `${instructor.courseCount} course${instructor.courseCount === 1 ? "" : "s"} · ${instructor.rating} rating · ${instructor.studentCount.toLocaleString("en-US")} learners`,
    initials: instructor.initials,
    accent: instructor.accent,
  })),
  ...adminTeam.map((member) => ({
    id: member.id,
    name: member.name,
    email: member.email,
    role: "admin" as const,
    plan: "Staff",
    status: member.status,
    joined: member.joined,
    lastActive: member.lastActive,
    scope: `${member.team} · ${member.title}`,
    signal: member.status === "invited" ? "Invitation pending" : "Console access",
    initials: member.initials,
    accent: member.accent,
  })),
];

const joinedLabel = (value: string) => (value.length === 4 ? value : formatDate(value));

export default function AdminUsersPage() {
  const push = useToastStore((state) => state.push);
  const [users, setUsers] = useState<DirectoryUser[]>(directory);
  const [roleTab, setRoleTab] = useState<DirRole>("student");
  const [query, setQuery] = useState("");
  const [plan, setPlan] = useState("all");
  const [status, setStatus] = useState("all");
  const [sortKey, setSortKey] = useState<"name" | "joined">("name");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [draftRole, setDraftRole] = useState<DirRole>("student");
  const [draftStatus, setDraftStatus] = useState<DirStatus>("active");
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteName, setInviteName] = useState("");
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState<DirRole>("student");

  const roleCounts = useMemo(
    () => ({
      student: users.filter((user) => user.role === "student").length,
      instructor: users.filter((user) => user.role === "instructor").length,
      admin: users.filter((user) => user.role === "admin").length,
    }),
    [users],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return users.filter(
      (user) =>
        user.role === roleTab &&
        (plan === "all" || user.plan === plan) &&
        (status === "all" || user.status === status) &&
        (!q || [user.name, user.email, user.scope].some((value) => value.toLowerCase().includes(q))),
    );
  }, [users, roleTab, query, plan, status]);

  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      const result = sortKey === "name" ? a.name.localeCompare(b.name) : a.joined.localeCompare(b.joined);
      return sortDir === "asc" ? result : -result;
    });
  }, [filtered, sortKey, sortDir]);

  const pageSize = 8;
  const pageCount = Math.max(1, Math.ceil(sorted.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const pageRows = sorted.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const selected = users.find((user) => user.id === selectedId) ?? null;
  const dirty = selected ? draftRole !== selected.role || draftStatus !== selected.status : false;

  const openUser = (user: DirectoryUser) => {
    setSelectedId(user.id);
    setDraftRole(user.role);
    setDraftStatus(user.status);
  };

  const onSort = (key: string) => {
    if (sortKey === key) {
      setSortDir((dir) => (dir === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key as "name" | "joined");
      setSortDir("asc");
    }
  };

  const copyEmail = async (user: DirectoryUser) => {
    try {
      await navigator.clipboard.writeText(user.email);
      push({ title: "Email copied", description: user.email, tone: "success" });
    } catch {
      push({ title: "Could not copy", description: "Clipboard access was blocked by the browser.", tone: "danger" });
    }
  };

  const setStatusFor = (user: DirectoryUser) => {
    const next: DirStatus = user.status === "suspended" ? "active" : "suspended";
    setUsers((prev) => prev.map((item) => (item.id === user.id ? { ...item, status: next } : item)));
    push({
      title: next === "suspended" ? "Account suspended" : "Account reactivated",
      description: `${user.name} · ${next === "suspended" ? "cannot sign in until reactivated" : "access restored"}`,
      tone: next === "suspended" ? "warning" : "success",
    });
  };

  const saveDrawer = () => {
    if (!selected) return;
    setUsers((prev) =>
      prev.map((item) => (item.id === selected.id ? { ...item, role: draftRole, status: draftStatus } : item)),
    );
    push({
      title: "User updated",
      description: `${selected.name} is now ${roleLabel[draftRole]} · ${draftStatus}.`,
      tone: "success",
    });
  };

  const exportCsv = () => {
    downloadCsv(
      `eduvance-${roleTab}s.csv`,
      sorted.map((user) => ({
        Name: user.name,
        Email: user.email,
        Role: roleLabel[user.role],
        Plan: user.plan,
        Status: user.status,
        Joined: joinedLabel(user.joined),
        "Last active": user.lastActive,
        Scope: user.scope,
        Signals: user.signal,
      })),
    );
    push({ title: "Directory exported", description: `${sorted.length} ${roleTab} records downloaded.`, tone: "success" });
  };

  const sendInvite = () => {
    if (!inviteName.trim() || !inviteEmail.includes("@")) {
      push({ title: "Check the invitation", description: "A name and a valid email are required.", tone: "warning" });
      return;
    }
    const newUser: DirectoryUser = {
      id: `usr-${Date.now()}`,
      name: inviteName.trim(),
      email: inviteEmail.trim(),
      role: inviteRole,
      plan: inviteRole === "student" ? "Free" : inviteRole === "instructor" ? "Creator" : "Staff",
      status: "invited",
      joined: new Date().toISOString().slice(0, 10),
      lastActive: "Never",
      scope: inviteRole === "admin" ? "Support" : "Not set",
      signal: "Invitation pending",
      initials: initialsOf(inviteName.trim()),
    };
    setUsers((prev) => [newUser, ...prev]);
    setRoleTab(inviteRole);
    setPage(1);
    setInviteOpen(false);
    setInviteName("");
    setInviteEmail("");
    push({ title: "Invitation sent", description: `${newUser.email} was invited as ${roleLabel[inviteRole]}.`, tone: "success" });
  };

  const planOptions = roleTab === "student" ? ["Free", "Plus", "Institution"] : roleTab === "instructor" ? ["Creator"] : ["Staff"];

  return (
    <>
      <PageHeader
        title="Users"
        description={`${roleCounts.student} students · ${roleCounts.instructor} instructors · ${roleCounts.admin} admin and staff accounts.`}
        actions={
          <button type="button" className="btn btn-primary" onClick={() => setInviteOpen(true)}>
            <UserPlus aria-hidden="true" /> Invite user
          </button>
        }
      />

      <div style={{ marginBottom: "var(--space-4)" }}>
        <Tabs
          ariaLabel="User role"
          value={roleTab}
          onChange={(value) => {
            setRoleTab(value as DirRole);
            setPlan("all");
            setPage(1);
          }}
          items={[
            { value: "student", label: "Students", count: roleCounts.student },
            { value: "instructor", label: "Instructors", count: roleCounts.instructor },
            { value: "admin", label: "Admins & staff", count: roleCounts.admin },
          ]}
        />
      </div>

      <div className="table-wrap">
        <div className="table-toolbar">
          <div className="group">
            <div className="input-wrap search">
              <Search aria-hidden="true" />
              <input
                className="input"
                type="search"
                placeholder="Search name, email, country…"
                aria-label="Search users"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setPage(1);
                }}
              />
            </div>
            <select
              className="select"
              aria-label="Filter by plan"
              value={plan}
              onChange={(event) => {
                setPlan(event.target.value);
                setPage(1);
              }}
            >
              <option value="all">All plans</option>
              {planOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <select
              className="select"
              aria-label="Filter by status"
              value={status}
              onChange={(event) => {
                setStatus(event.target.value);
                setPage(1);
              }}
            >
              <option value="all">Any status</option>
              <option value="active">Active</option>
              <option value="invited">Invited</option>
              <option value="suspended">Suspended</option>
            </select>
            {query || plan !== "all" || status !== "all" ? (
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => {
                  setQuery("");
                  setPlan("all");
                  setStatus("all");
                  setPage(1);
                }}
              >
                Reset
              </button>
            ) : null}
          </div>
          <div className="group">
            <button type="button" className="btn btn-secondary btn-sm" onClick={exportCsv} disabled={!sorted.length}>
              <Download aria-hidden="true" /> Export CSV
            </button>
          </div>
        </div>

        <table className="table">
          <thead>
            <tr>
              <SortHeader label="User" sortKey="name" activeKey={sortKey} dir={sortDir} onSort={onSort} />
              <th>Role</th>
              <th>Plan</th>
              <th>Status</th>
              <SortHeader label="Joined" sortKey="joined" activeKey={sortKey} dir={sortDir} onSort={onSort} />
              <th>Last active</th>
              <th>Signals</th>
              <th style={{ textAlign: "right" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {pageRows.map((user) => (
              <tr key={user.id}>
                <td>
                  <button type="button" className="cell-person person-btn" onClick={() => openUser(user)}>
                    <Avatar name={user.name} initials={user.initials} accent={user.accent} size="sm" />
                    <span className="who">
                      <strong>{user.name}</strong>
                      <span>{user.email}</span>
                    </span>
                  </button>
                </td>
                <td>
                  <span className="badge badge-outline">{roleLabel[user.role]}</span>
                </td>
                <td>{user.plan}</td>
                <td>
                  <StatusBadge status={user.status} />
                </td>
                <td className="tabular">{joinedLabel(user.joined)}</td>
                <td>{user.lastActive}</td>
                <td>
                  <span className="admin-meta">{user.signal}</span>
                </td>
                <td>
                  <div className="actions">
                    <RowMenu
                      label={`Actions for ${user.name}`}
                      actions={[
                        { label: "View profile", icon: Eye, onSelect: () => openUser(user) },
                        { label: "Copy email", icon: Copy, onSelect: () => void copyEmail(user) },
                        {
                          label: "Send password reset",
                          icon: KeyRound,
                          onSelect: () =>
                            push({
                              title: "Password reset sent",
                              description: `A reset link went to ${user.email}.`,
                              tone: "info",
                            }),
                        },
                        {
                          label: "Export user record",
                          icon: Download,
                          onSelect: () => {
                            downloadCsv(`eduvance-user-${user.id}.csv`, [
                              {
                                Name: user.name,
                                Email: user.email,
                                Role: user.role,
                                Plan: user.plan,
                                Status: user.status,
                                Joined: joinedLabel(user.joined),
                                Scope: user.scope,
                              },
                            ]);
                            push({ title: "User record exported", description: user.name, tone: "success" });
                          },
                        },
                        {
                          label: user.status === "suspended" ? "Reactivate account" : "Suspend account",
                          icon: user.status === "suspended" ? UserCheck : UserX,
                          danger: user.status !== "suspended",
                          separatorBefore: true,
                          onSelect: () => setStatusFor(user),
                        },
                      ]}
                    />
                  </div>
                </td>
              </tr>
            ))}
            {!pageRows.length ? (
              <tr>
                <td colSpan={8}>
                  <EmptyState
                    icon={<UserRound aria-hidden="true" />}
                    title="No users match those filters"
                    description="Try a different plan, status, or search term. The directory only contains accounts you have access to."
                    action={
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => {
                          setQuery("");
                          setPlan("all");
                          setStatus("all");
                          setPage(1);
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
            Showing {sorted.length ? (currentPage - 1) * pageSize + 1 : 0}–{Math.min(currentPage * pageSize, sorted.length)} of{" "}
            {sorted.length} {roleTab === "admin" ? "staff" : roleTab} records
          </span>
          <AdminPagination page={currentPage} pageCount={pageCount} onPage={setPage} />
        </div>
      </div>

      <Drawer
        open={Boolean(selected)}
        onClose={() => setSelectedId(null)}
        title="User profile"
        footer={
          selected ? (
            <>
              <button type="button" className="btn btn-secondary" onClick={() => setSelectedId(null)}>
                Close
              </button>
              <button type="button" className="btn btn-primary" onClick={saveDrawer} disabled={!dirty}>
                Save changes
              </button>
            </>
          ) : null
        }
      >
        {selected ? (
          <>
            <div className="drawer-profile">
              <Avatar name={selected.name} initials={selected.initials} accent={selected.accent} size="lg" />
              <div className="who">
                <strong>{selected.name}</strong>
                <span>{selected.email}</span>
                <div className="badge-row" style={{ marginTop: 6 }}>
                  <StatusBadge status={selected.status} />
                  <span className="badge badge-neutral">{roleLabel[selected.role]}</span>
                </div>
              </div>
            </div>

            <dl className="kv-list">
              <div className="kv-row">
                <dt>User ID</dt>
                <dd className="mono">{selected.id}</dd>
              </div>
              <div className="kv-row">
                <dt>Plan</dt>
                <dd>{selected.plan}</dd>
              </div>
              <div className="kv-row">
                <dt>Country / team</dt>
                <dd>{selected.scope}</dd>
              </div>
              <div className="kv-row">
                <dt>Joined</dt>
                <dd>{joinedLabel(selected.joined)}</dd>
              </div>
              <div className="kv-row">
                <dt>Last active</dt>
                <dd>{selected.lastActive}</dd>
              </div>
              <div className="kv-row">
                <dt>Signals</dt>
                <dd>{selected.signal}</dd>
              </div>
            </dl>

            <div className="drawer-section">
              <p className="drawer-section-title">Role management</p>
              <div className="field">
                <label className="label" htmlFor="user-role">
                  Platform role
                </label>
                <select
                  id="user-role"
                  className="select"
                  value={draftRole}
                  onChange={(event) => setDraftRole(event.target.value as DirRole)}
                >
                  <option value="student">Student</option>
                  <option value="instructor">Instructor</option>
                  <option value="admin">Admin</option>
                </select>
                <p className="hint">Role changes apply at the next sign-in. Permissions follow the role matrix.</p>
              </div>
              <div className="admin-row" style={{ marginTop: "var(--space-4)" }}>
                <div>
                  <strong style={{ fontSize: "var(--text-sm)", color: "var(--ink)" }}>Account status</strong>
                  <p className="hint">Suspended accounts keep their data but cannot sign in.</p>
                </div>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={draftStatus !== "suspended"}
                    onChange={() => setDraftStatus((value) => (value === "suspended" ? "active" : "suspended"))}
                  />
                  <span>{draftStatus === "suspended" ? "Suspended" : "Active"}</span>
                </label>
              </div>
            </div>

            <div className="drawer-section">
              <p className="drawer-section-title">Recent account activity</p>
              <div className="timeline">
                <div className="timeline-item is-current">
                  <strong>Profile opened for review</strong>
                  <span>Just now · by you</span>
                </div>
                <div className="timeline-item">
                  <strong>Last activity</strong>
                  <span>{selected.lastActive}</span>
                </div>
                <div className="timeline-item">
                  <strong>Joined EDUVANCE</strong>
                  <span>{joinedLabel(selected.joined)}</span>
                </div>
              </div>
            </div>
          </>
        ) : null}
      </Drawer>

      <Modal
        open={inviteOpen}
        onClose={() => setInviteOpen(false)}
        title="Invite a user"
        description="They receive an email with a sign-in link and the role you choose."
        footer={
          <>
            <button type="button" className="btn btn-secondary" onClick={() => setInviteOpen(false)}>
              Cancel
            </button>
            <button type="button" className="btn btn-primary" onClick={sendInvite}>
              <Send aria-hidden="true" /> Send invitation
            </button>
          </>
        }
      >
        <div className="field-row">
          <div className="field">
            <label className="label" htmlFor="invite-name">
              Full name
            </label>
            <input
              id="invite-name"
              className="input"
              value={inviteName}
              onChange={(event) => setInviteName(event.target.value)}
              placeholder="Amina Diallo"
            />
          </div>
          <div className="field">
            <label className="label" htmlFor="invite-email">
              Email
            </label>
            <input
              id="invite-email"
              className="input"
              type="email"
              value={inviteEmail}
              onChange={(event) => setInviteEmail(event.target.value)}
              placeholder="amina@institution.edu"
            />
          </div>
        </div>
        <div className="field" style={{ marginTop: "var(--space-4)" }}>
          <label className="label" htmlFor="invite-role">
            Role
          </label>
          <select
            id="invite-role"
            className="select"
            value={inviteRole}
            onChange={(event) => setInviteRole(event.target.value as DirRole)}
          >
            <option value="student">Student</option>
            <option value="instructor">Instructor</option>
            <option value="admin">Admin</option>
          </select>
          <p className="hint">Admin invitations are logged in the audit trail.</p>
        </div>
      </Modal>
    </>
  );
}
