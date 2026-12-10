"use client";

import { useMemo, useState, type CSSProperties } from "react";
import {
  Archive,
  Check,
  Copy,
  Eye,
  EyeOff,
  FileText,
  FolderOpen,
  HelpCircle,
  Newspaper,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Tabs } from "@/components/ui/Tabs";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { EmptyState } from "@/components/ui/Feedback";
import { Drawer, Modal } from "@/components/ui/Overlays";
import { RowMenu } from "@/components/admin/RowMenu";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { formatDate, slugify } from "@/lib/utils";
import { useToastStore } from "@/store/useToastStore";
import {
  initialContentItems,
  type ContentItem,
  type ContentType,
} from "@/features/admin/data";

type ContentTab = "all" | ContentType;

const typeGlyph: Record<ContentType, LucideIcon> = {
  "Blog post": Newspaper,
  "Help article": HelpCircle,
  Page: FileText,
  Resource: FolderOpen,
};

export default function AdminContentPage() {
  const push = useToastStore((state) => state.push);
  const [items, setItems] = useState<ContentItem[]>(() => initialContentItems.map((item) => ({ ...item })));
  const [tab, setTab] = useState<ContentTab>("all");
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [draftTitle, setDraftTitle] = useState("");
  const [draftType, setDraftType] = useState<ContentType>("Help article");
  const [draftSlug, setDraftSlug] = useState("");
  const [draftExcerpt, setDraftExcerpt] = useState("");

  const counts = useMemo(
    () => ({
      all: items.length,
      "Blog post": items.filter((item) => item.type === "Blog post").length,
      "Help article": items.filter((item) => item.type === "Help article").length,
      Page: items.filter((item) => item.type === "Page").length,
      Resource: items.filter((item) => item.type === "Resource").length,
    }),
    [items],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter(
      (item) =>
        (tab === "all" || item.type === tab) &&
        (status === "all" || item.status === status) &&
        (!q || [item.title, item.slug, item.author, item.excerpt].some((value) => value.toLowerCase().includes(q))),
    );
  }, [items, tab, status, query]);

  const selected = items.find((item) => item.id === selectedId) ?? null;
  const deleteItem = items.find((item) => item.id === deleteId) ?? null;

  const togglePublish = (item: ContentItem) => {
    const next = item.status === "published" ? "draft" : "published";
    setItems((prev) => prev.map((entry) => (entry.id === item.id ? { ...entry, status: next } : entry)));
    push({
      title: next === "published" ? "Content published" : "Content unpublished",
      description: item.title,
      tone: next === "published" ? "success" : "info",
    });
  };

  const archiveItem = (item: ContentItem) => {
    setItems((prev) => prev.map((entry) => (entry.id === item.id ? { ...entry, status: "archived" } : entry)));
    push({ title: "Content archived", description: `${item.title} is hidden from the public site.`, tone: "warning" });
  };

  const copyLink = async (item: ContentItem) => {
    if (!item.href) {
      push({ title: "No public link", description: "This item is internal or unpublished.", tone: "info" });
      return;
    }
    try {
      await navigator.clipboard.writeText(`${window.location.origin}${item.href}`);
      push({ title: "Link copied", description: item.href, tone: "success" });
    } catch {
      push({ title: "Could not copy", description: "Clipboard access was blocked by the browser.", tone: "danger" });
    }
  };

  const createDraft = () => {
    if (draftTitle.trim().length < 3) {
      push({ title: "Add a title", description: "Titles need at least 3 characters.", tone: "warning" });
      return;
    }
    const item: ContentItem = {
      id: `content-${Date.now()}`,
      title: draftTitle.trim(),
      slug: draftSlug.trim() || slugify(draftTitle),
      type: draftType,
      status: "draft",
      author: "Mehwish Baig",
      updatedAt: new Date().toISOString().slice(0, 10),
      views: 0,
      excerpt: draftExcerpt.trim() || "Draft created in the admin console.",
      body: draftExcerpt.trim() || "Draft content. Open the editorial workspace to write the body.",
    };
    setItems((prev) => [item, ...prev]);
    setTab("all");
    setCreateOpen(false);
    setDraftTitle("");
    setDraftSlug("");
    setDraftExcerpt("");
    setDraftType("Help article");
    push({ title: "Draft created", description: item.title, tone: "success" });
  };

  const confirmDelete = () => {
    if (!deleteItem) return;
    setItems((prev) => prev.filter((item) => item.id !== deleteItem.id));
    push({ title: "Content deleted", description: deleteItem.title, tone: "warning" });
    setDeleteId(null);
    if (selectedId === deleteItem.id) setSelectedId(null);
  };

  return (
    <>
      <PageHeader
        title="Content"
        description={`${items.length} editorial items · ${items.filter((item) => item.status === "published").length} published · ${items.filter((item) => item.status === "review").length} in review.`}
        actions={
          <button type="button" className="btn btn-primary" onClick={() => setCreateOpen(true)}>
            <Plus aria-hidden="true" /> New content
          </button>
        }
      />

      <div style={{ marginBottom: "var(--space-4)" }}>
        <Tabs
          ariaLabel="Content type"
          value={tab}
          onChange={(value) => setTab(value as ContentTab)}
          items={[
            { value: "all", label: "All content", count: counts.all },
            { value: "Blog post", label: "Blog posts", count: counts["Blog post"] },
            { value: "Help article", label: "Help articles", count: counts["Help article"] },
            { value: "Page", label: "Pages", count: counts.Page },
            { value: "Resource", label: "Resources", count: counts.Resource },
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
                placeholder="Search title, slug, author…"
                aria-label="Search content"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </div>
            <select className="select" aria-label="Filter by status" value={status} onChange={(event) => setStatus(event.target.value)}>
              <option value="all">Any status</option>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
              <option value="review">In review</option>
              <option value="archived">Archived</option>
            </select>
            {query || status !== "all" ? (
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => {
                  setQuery("");
                  setStatus("all");
                }}
              >
                Reset
              </button>
            ) : null}
          </div>
          <span className="admin-meta">{filtered.length} items · editorial workspace</span>
        </div>

        <table className="table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Type</th>
              <th>Status</th>
              <th>Author</th>
              <th>Updated</th>
              <th className="num">Views</th>
              <th>Published</th>
              <th style={{ textAlign: "right" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => {
              const Glyph = typeGlyph[item.type];
              return (
                <tr key={item.id}>
                  <td>
                    <button type="button" className="cell-person person-btn" onClick={() => setSelectedId(item.id)}>
                      <span className="accent-tile" style={{ "--tile-accent": "var(--role-accent)" } as CSSProperties} aria-hidden="true">
                        <Glyph />
                      </span>
                      <span className="who">
                        <strong>{item.title}</strong>
                        <span className="mono">/{item.slug}</span>
                      </span>
                    </button>
                  </td>
                  <td>
                    <span className="badge badge-outline">{item.type}</span>
                  </td>
                  <td>
                    <StatusBadge status={item.status} tone={item.status === "review" ? "info" : undefined} />
                  </td>
                  <td>{item.author}</td>
                  <td className="tabular">{formatDate(item.updatedAt)}</td>
                  <td className="num">{item.views.toLocaleString("en-US")}</td>
                  <td>
                    <label className="switch">
                      <input
                        type="checkbox"
                        checked={item.status === "published"}
                        onChange={() => togglePublish(item)}
                        aria-label={`${item.status === "published" ? "Unpublish" : "Publish"} ${item.title}`}
                      />
                    </label>
                  </td>
                  <td>
                    <div className="actions">
                      <RowMenu
                        label={`Actions for ${item.title}`}
                        actions={[
                          { label: "Open detail", icon: Eye, onSelect: () => setSelectedId(item.id) },
                          { label: "Copy public link", icon: Copy, onSelect: () => void copyLink(item) },
                          {
                            label: item.status === "published" ? "Unpublish" : "Publish",
                            icon: item.status === "published" ? EyeOff : Check,
                            onSelect: () => togglePublish(item),
                          },
                          {
                            label: "Archive",
                            icon: Archive,
                            separatorBefore: true,
                            onSelect: () => archiveItem(item),
                          },
                          {
                            label: "Delete",
                            icon: Trash2,
                            danger: true,
                            onSelect: () => setDeleteId(item.id),
                          },
                        ]}
                      />
                    </div>
                  </td>
                </tr>
              );
            })}
            {!filtered.length ? (
              <tr>
                <td colSpan={8}>
                  <EmptyState
                    icon={<FileText aria-hidden="true" />}
                    title="No content matches"
                    description="Try another type, status, or search term. New drafts land at the top."
                    action={
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => {
                          setQuery("");
                          setStatus("all");
                          setTab("all");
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
          <span>{filtered.length} of {items.length} items</span>
          <span className="admin-meta">Published content appears on the public site</span>
        </div>
      </div>

      <Drawer
        open={Boolean(selected)}
        onClose={() => setSelectedId(null)}
        title="Content detail"
        footer={
          selected ? (
            <>
              <button type="button" className="btn btn-secondary" onClick={() => archiveItem(selected)}>
                Archive
              </button>
              <button type="button" className="btn btn-primary" onClick={() => togglePublish(selected)}>
                {selected.status === "published" ? "Unpublish" : "Publish"}
              </button>
            </>
          ) : null
        }
      >
        {selected ? (
          <>
            <div className="drawer-profile">
              <span className="accent-tile accent-tile-lg" style={{ "--tile-accent": "var(--role-accent)" } as CSSProperties} aria-hidden="true">
                {(() => {
                  const Glyph = typeGlyph[selected.type];
                  return <Glyph />;
                })()}
              </span>
              <div className="who">
                <strong>{selected.title}</strong>
                <span className="mono">/{selected.slug}</span>
                <div className="badge-row" style={{ marginTop: 6 }}>
                  <StatusBadge status={selected.status} tone={selected.status === "review" ? "info" : undefined} />
                  <span className="badge badge-neutral">{selected.type}</span>
                </div>
              </div>
            </div>

            <dl className="kv-list">
              <div className="kv-row">
                <dt>Content ID</dt>
                <dd className="mono">{selected.id}</dd>
              </div>
              <div className="kv-row">
                <dt>Author</dt>
                <dd>{selected.author}</dd>
              </div>
              <div className="kv-row">
                <dt>Updated</dt>
                <dd>{formatDate(selected.updatedAt)}</dd>
              </div>
              <div className="kv-row">
                <dt>Views</dt>
                <dd className="mono">{selected.views.toLocaleString("en-US")}</dd>
              </div>
              <div className="kv-row">
                <dt>Public link</dt>
                <dd className="mono">{selected.href ?? "Internal only"}</dd>
              </div>
            </dl>

            <div className="drawer-section">
              <p className="drawer-section-title">Excerpt</p>
              <p style={{ fontSize: "var(--text-sm)", color: "var(--ink-2)", lineHeight: 1.6 }}>{selected.excerpt}</p>
            </div>

            <div className="drawer-section">
              <p className="drawer-section-title">Body preview</p>
              <div className="panel">
                <p style={{ fontSize: "var(--text-sm)", color: "var(--ink-2)", lineHeight: 1.65 }}>{selected.body}</p>
              </div>
            </div>

            <div className="drawer-section">
              <div className="admin-row">
                <div>
                  <strong style={{ fontSize: "var(--text-sm)", color: "var(--ink)" }}>Publishing</strong>
                  <p className="hint">Unpublished items stay visible only in the console.</p>
                </div>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={selected.status === "published"}
                    onChange={() => togglePublish(selected)}
                    aria-label={`Toggle publish state for ${selected.title}`}
                  />
                  <span>{selected.status === "published" ? "Live" : "Hidden"}</span>
                </label>
              </div>
              <button type="button" className="btn btn-secondary btn-sm" style={{ marginTop: "var(--space-3)" }} onClick={() => void copyLink(selected)}>
                <Copy aria-hidden="true" /> Copy public link
              </button>
            </div>
          </>
        ) : null}
      </Drawer>

      <Modal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="New content"
        description="Start a draft. It stays private until you publish it."
        footer={
          <>
            <button type="button" className="btn btn-secondary" onClick={() => setCreateOpen(false)}>
              Cancel
            </button>
            <button type="button" className="btn btn-primary" onClick={createDraft}>
              Create draft
            </button>
          </>
        }
      >
        <div className="field">
          <label className="label" htmlFor="content-title">
            Title
          </label>
          <input
            id="content-title"
            className="input"
            value={draftTitle}
            onChange={(event) => setDraftTitle(event.target.value)}
            placeholder="What is this piece about?"
          />
        </div>
        <div className="field-row" style={{ marginTop: "var(--space-4)" }}>
          <div className="field">
            <label className="label" htmlFor="content-type">
              Type
            </label>
            <select
              id="content-type"
              className="select"
              value={draftType}
              onChange={(event) => setDraftType(event.target.value as ContentType)}
            >
              <option value="Blog post">Blog post</option>
              <option value="Help article">Help article</option>
              <option value="Page">Page</option>
              <option value="Resource">Resource</option>
            </select>
          </div>
          <div className="field">
            <label className="label" htmlFor="content-slug">
              Slug
            </label>
            <input
              id="content-slug"
              className="input mono"
              value={draftSlug}
              onChange={(event) => setDraftSlug(event.target.value)}
              placeholder={slugify(draftTitle) || "auto-from-title"}
            />
          </div>
        </div>
        <div className="field" style={{ marginTop: "var(--space-4)" }}>
          <label className="label" htmlFor="content-excerpt">
            Excerpt
          </label>
          <textarea
            id="content-excerpt"
            className="textarea"
            value={draftExcerpt}
            onChange={(event) => setDraftExcerpt(event.target.value)}
            placeholder="One or two sentences for cards and search results."
          />
        </div>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteItem)}
        onClose={() => setDeleteId(null)}
        onConfirm={confirmDelete}
        title="Delete content?"
        confirmLabel="Delete permanently"
        description={deleteItem ? `“${deleteItem.title}” will be removed.` : undefined}
      >
        <p style={{ fontSize: "var(--text-sm)", color: "var(--ink-2)" }}>
          Published links will stop resolving. Archive instead if you may need it later.
        </p>
      </ConfirmDialog>
    </>
  );
}
