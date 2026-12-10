"use client";

import { useState, type CSSProperties } from "react";
import { Copy, Plus, ShieldCheck, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Modal } from "@/components/ui/Overlays";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { RowMenu } from "@/components/admin/RowMenu";
import { slugify } from "@/lib/utils";
import { useToastStore } from "@/store/useToastStore";
import { allPermissionKeys, initialRoles, permissionGroups, type RoleDef } from "@/features/admin/data";

export default function AdminRolesPage() {
  const push = useToastStore((state) => state.push);
  const [roles, setRoles] = useState<RoleDef[]>(() => initialRoles.map((role) => ({ ...role, permissions: [...role.permissions] })));
  const [dirty, setDirty] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [newRoleName, setNewRoleName] = useState("");
  const [newRoleDesc, setNewRoleDesc] = useState("");
  const [newRoleBase, setNewRoleBase] = useState("role-student");
  const [deleteRoleId, setDeleteRoleId] = useState<string | null>(null);

  const deleteRole = roles.find((role) => role.id === deleteRoleId) ?? null;

  const togglePermission = (roleId: string, permission: string) => {
    setRoles((prev) =>
      prev.map((role) =>
        role.id === roleId
          ? {
              ...role,
              permissions: role.permissions.includes(permission)
                ? role.permissions.filter((item) => item !== permission)
                : [...role.permissions, permission],
            }
          : role,
      ),
    );
    setDirty(true);
  };

  const save = () => {
    setDirty(false);
    push({ title: "Permissions saved", description: `${roles.length} roles updated across ${allPermissionKeys.length} permissions.`, tone: "success" });
  };

  const discard = () => {
    setRoles(initialRoles.map((role) => ({ ...role, permissions: [...role.permissions] })));
    setDirty(false);
    push({ title: "Changes discarded", description: "The matrix is back to the last saved state.", tone: "info" });
  };

  const duplicateRole = (role: RoleDef) => {
    const copy: RoleDef = {
      ...role,
      id: `role-copy-${Date.now()}`,
      name: `${role.name} (copy)`,
      system: false,
      members: 0,
      permissions: [...role.permissions],
    };
    setRoles((prev) => [...prev, copy]);
    setDirty(true);
    push({ title: "Role duplicated", description: `${copy.name} starts with ${copy.permissions.length} permissions.`, tone: "success" });
  };

  const createRole = () => {
    if (newRoleName.trim().length < 2) {
      push({ title: "Name the role", description: "At least two characters.", tone: "warning" });
      return;
    }
    if (roles.some((role) => role.name.toLowerCase() === newRoleName.trim().toLowerCase())) {
      push({ title: "Role already exists", description: "Pick a different name.", tone: "warning" });
      return;
    }
    const base = roles.find((role) => role.id === newRoleBase);
    const role: RoleDef = {
      id: `role-${slugify(newRoleName)}-${Date.now()}`,
      name: newRoleName.trim(),
      description: newRoleDesc.trim() || "Custom role created in the admin console.",
      members: 0,
      system: false,
      permissions: [...(base?.permissions ?? [])],
    };
    setRoles((prev) => [...prev, role]);
    setCreateOpen(false);
    setNewRoleName("");
    setNewRoleDesc("");
    setDirty(true);
    push({ title: "Role created", description: `${role.name} starts with ${role.permissions.length} permissions.`, tone: "success" });
  };

  const confirmDeleteRole = () => {
    if (!deleteRole) return;
    setRoles((prev) => prev.filter((role) => role.id !== deleteRole.id));
    setDeleteRoleId(null);
    setDirty(true);
    push({ title: "Role deleted", description: `${deleteRole.name} removed. Members fall back to Student.`, tone: "warning" });
  };

  return (
    <>
      <PageHeader
        title="Roles & permissions"
        description="Least privilege by default. Changes apply to every member of a role at their next sign-in."
        actions={
          <button type="button" className="btn btn-primary" onClick={() => setCreateOpen(true)}>
            <Plus aria-hidden="true" /> New role
          </button>
        }
      />

      <div className="role-strip">
        {roles.map((role) => (
          <div className="role-card" key={role.id}>
            <div className="role-card-top">
              <span className="accent-tile" style={{ "--tile-accent": "var(--role-accent)" } as CSSProperties} aria-hidden="true">
                <ShieldCheck />
              </span>
              <div style={{ minWidth: 0 }}>
                <strong>{role.name}</strong>
                <span>
                  {role.members.toLocaleString("en-US")} member{role.members === 1 ? "" : "s"}
                </span>
              </div>
              <RowMenu
                label={`Actions for ${role.name}`}
                actions={[
                  { label: "Duplicate role", icon: Copy, onSelect: () => duplicateRole(role) },
                  ...(!role.system
                    ? [
                        {
                          label: "Delete role",
                          icon: Trash2,
                          danger: true,
                          separatorBefore: true,
                          onSelect: () => setDeleteRoleId(role.id),
                        },
                      ]
                    : []),
                ]}
              />
            </div>
            <p>{role.description}</p>
            <span className="admin-meta">
              {role.permissions.length}/{allPermissionKeys.length} permissions
              {role.system ? " · system role" : ""}
            </span>
          </div>
        ))}
      </div>

      <section className="card" style={{ marginTop: "var(--space-5)" }}>
        <div className="card-header">
          <div>
            <h2 className="card-title">Permission matrix</h2>
            <p className="card-subtitle">Toggle a cell to grant or revoke a capability. The Admin column is locked.</p>
          </div>
          <span className="badge badge-warning">{roles.length} roles</span>
        </div>
        <div className="card-body" style={{ paddingTop: "var(--space-3)" }}>
          <div className="table-wrap">
            <table className="table perm-table">
              <thead>
                <tr>
                  <th>Permission</th>
                  {roles.map((role) => (
                    <th key={role.id}>
                      {role.name}
                      <span className="role-col-sub">
                        {role.members.toLocaleString("en-US")} member{role.members === 1 ? "" : "s"}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {permissionGroups.map((group) => (
                  <RoleGroupRows
                    key={group.id}
                    group={group}
                    roles={roles}
                    onToggle={togglePermission}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <div className="save-bar">
        <span className="status">
          <ShieldCheck size={15} aria-hidden="true" style={{ color: dirty ? "var(--warning)" : "var(--success)" }} />
          {dirty ? "Unsaved permission changes" : "All changes saved"}
        </span>
        <span style={{ display: "flex", gap: "var(--space-2)", flexWrap: "wrap" }}>
          <button type="button" className="btn btn-secondary" onClick={discard} disabled={!dirty}>
            Discard
          </button>
          <button type="button" className="btn btn-primary" onClick={save} disabled={!dirty}>
            Save changes
          </button>
        </span>
      </div>

      <Modal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Create a role"
        description="Start from an existing role, then fine-tune the matrix."
        footer={
          <>
            <button type="button" className="btn btn-secondary" onClick={() => setCreateOpen(false)}>
              Cancel
            </button>
            <button type="button" className="btn btn-primary" onClick={createRole}>
              Create role
            </button>
          </>
        }
      >
        <div className="field">
          <label className="label" htmlFor="role-name">
            Role name
          </label>
          <input
            id="role-name"
            className="input"
            value={newRoleName}
            onChange={(event) => setNewRoleName(event.target.value)}
            placeholder="e.g. Content reviewer"
          />
        </div>
        <div className="field" style={{ marginTop: "var(--space-4)" }}>
          <label className="label" htmlFor="role-desc">
            Description
          </label>
          <textarea
            id="role-desc"
            className="textarea"
            value={newRoleDesc}
            onChange={(event) => setNewRoleDesc(event.target.value)}
            placeholder="What is this role responsible for?"
          />
        </div>
        <div className="field" style={{ marginTop: "var(--space-4)" }}>
          <label className="label" htmlFor="role-base">
            Copy permissions from
          </label>
          <select id="role-base" className="select" value={newRoleBase} onChange={(event) => setNewRoleBase(event.target.value)}>
            {roles.map((role) => (
              <option key={role.id} value={role.id}>
                {role.name} · {role.permissions.length} permissions
              </option>
            ))}
          </select>
          <p className="hint">You can change every cell after creating the role.</p>
        </div>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteRole)}
        onClose={() => setDeleteRoleId(null)}
        onConfirm={confirmDeleteRole}
        title="Delete role?"
        confirmLabel="Delete role"
        description={deleteRole ? `“${deleteRole.name}” will be removed.` : undefined}
      >
        <p style={{ fontSize: "var(--text-sm)", color: "var(--ink-2)" }}>
          {deleteRole?.members.toLocaleString("en-US")} members currently use this role. They fall back to the Student role
          until reassigned.
        </p>
      </ConfirmDialog>
    </>
  );
}

function RoleGroupRows({
  group,
  roles,
  onToggle,
}: {
  group: (typeof permissionGroups)[number];
  roles: RoleDef[];
  onToggle: (roleId: string, permission: string) => void;
}) {
  return (
    <>
      <tr className="perm-group-row">
        <td colSpan={roles.length + 1}>{group.label}</td>
      </tr>
      {group.permissions.map((permission) => (
        <tr key={permission.key}>
          <td>
            <span className="cell-title">
              <strong>{permission.label}</strong>
              <span>{permission.description}</span>
            </span>
            <span className="mono perm-key">{permission.key}</span>
          </td>
          {roles.map((role) => {
            const locked = role.id === "role-admin";
            return (
              <td key={role.id}>
                <label className="check perm-check">
                  <input
                    type="checkbox"
                    checked={locked || role.permissions.includes(permission.key)}
                    disabled={locked}
                    onChange={() => onToggle(role.id, permission.key)}
                    aria-label={`${permission.label} for ${role.name}`}
                  />
                </label>
              </td>
            );
          })}
        </tr>
      ))}
    </>
  );
}
