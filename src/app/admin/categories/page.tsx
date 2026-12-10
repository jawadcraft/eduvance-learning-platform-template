"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { BookOpen, Eye, EyeOff, Pencil, Plus, Search, Tag, Trash2 } from "lucide-react";
import type { Category } from "@/types";
import { PageHeader } from "@/components/ui/PageHeader";
import { EmptyState } from "@/components/ui/Feedback";
import { Modal } from "@/components/ui/Overlays";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { RowMenu } from "@/components/admin/RowMenu";
import { slugify } from "@/lib/utils";
import { useToastStore } from "@/store/useToastStore";
import { categories } from "@/data/categories";

const categorySchema = z.object({
  name: z.string().trim().min(2, "Use at least 2 characters.").max(48, "Keep the name under 48 characters."),
  slug: z
    .string()
    .trim()
    .min(2, "A slug is required.")
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Lowercase letters, numbers, and hyphens only."),
  blurb: z.string().trim().min(12, "Write at least 12 characters.").max(140, "Keep it under 140 characters."),
  accent: z.string().min(1),
});

type CategoryForm = z.infer<typeof categorySchema>;

const accentChoices = [
  { label: "Violet", value: "var(--chart-1)" },
  { label: "Teal", value: "var(--chart-2)" },
  { label: "Amber", value: "var(--chart-3)" },
  { label: "Lilac", value: "var(--chart-4)" },
  { label: "Rose", value: "var(--chart-5)" },
  { label: "Green", value: "var(--success)" },
];

export default function AdminCategoriesPage() {
  const push = useToastStore((state) => state.push);
  const router = useRouter();
  const [items, setItems] = useState<Category[]>(() => categories.map((category) => ({ ...category })));
  const [hidden, setHidden] = useState<string[]>([]);
  const [query, setQuery] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Category | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    setError,
    formState: { errors },
  } = useForm<CategoryForm>({
    resolver: zodResolver(categorySchema),
    defaultValues: { name: "", slug: "", blurb: "", accent: "var(--chart-1)" },
  });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) => [item.name, item.slug, item.blurb].some((value) => value.toLowerCase().includes(q)));
  }, [items, query]);

  const openCreate = () => {
    setEditing(null);
    reset({ name: "", slug: "", blurb: "", accent: "var(--chart-1)" });
    setFormOpen(true);
  };

  const openEdit = (category: Category) => {
    setEditing(category);
    reset({ name: category.name, slug: category.slug, blurb: category.blurb, accent: category.accent });
    setFormOpen(true);
  };

  const onSubmit = (values: CategoryForm) => {
    const duplicate = items.some((item) => item.slug === values.slug && item.id !== editing?.id);
    if (duplicate) {
      setError("slug", { message: "That slug is already in use." });
      return;
    }
    if (editing) {
      setItems((prev) => prev.map((item) => (item.id === editing.id ? { ...item, ...values } : item)));
      push({ title: "Category updated", description: `“${values.name}” saved.`, tone: "success" });
    } else {
      setItems((prev) => [
        {
          id: `cat-${values.slug}-${Date.now()}`,
          slug: values.slug,
          name: values.name,
          blurb: values.blurb,
          courseCount: 0,
          icon: "tag",
          accent: values.accent,
        },
        ...prev,
      ]);
      push({ title: "Category created", description: `“${values.name}” is ready to use.`, tone: "success" });
    }
    setFormOpen(false);
  };

  const toggleListed = (category: Category) => {
    const isHidden = hidden.includes(category.id);
    setHidden((prev) => (isHidden ? prev.filter((id) => id !== category.id) : [...prev, category.id]));
    push({
      title: isHidden ? "Category listed" : "Category hidden",
      description: isHidden ? `${category.name} is visible again.` : `${category.name} is hidden from catalogue navigation.`,
      tone: "info",
    });
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    setItems((prev) => prev.filter((item) => item.id !== deleteTarget.id));
    push({
      title: "Category deleted",
      description: deleteTarget.courseCount
        ? `${deleteTarget.courseCount} courses keep their tag but lose this category page.`
        : `“${deleteTarget.name}” was removed.`,
      tone: "warning",
    });
    setDeleteTarget(null);
  };

  return (
    <>
      <PageHeader
        title="Categories"
        description={`${items.length} categories organizing the catalogue · ${items.reduce((sum, item) => sum + item.courseCount, 0)} course mappings.`}
        actions={
          <button type="button" className="btn btn-primary" onClick={openCreate}>
            <Plus aria-hidden="true" /> New category
          </button>
        }
      />

      <div className="card">
        <div className="table-toolbar" style={{ borderBottom: "1px solid var(--border)", background: "transparent", borderRadius: "var(--radius-lg) var(--radius-lg) 0 0" }}>
          <div className="group">
            <div className="input-wrap search">
              <Search aria-hidden="true" />
              <input
                className="input"
                type="search"
                placeholder="Search categories…"
                aria-label="Search categories"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </div>
            {query ? (
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setQuery("")}>
                Reset
              </button>
            ) : null}
          </div>
          <span className="admin-meta">
            {hidden.length ? `${hidden.length} hidden from navigation` : "All categories listed"}
          </span>
        </div>

        <div className="table-wrap" style={{ border: 0, borderRadius: 0 }}>
          <table className="table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Slug</th>
                <th className="num">Courses</th>
                <th>Listed</th>
                <th style={{ textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((category) => {
                const isHidden = hidden.includes(category.id);
                return (
                  <tr key={category.id}>
                    <td>
                      <div className="cell-main">
                        <span
                          className="category-glyph"
                          style={{ "--cat-accent": category.accent } as CSSProperties}
                          aria-hidden="true"
                        >
                          <Tag />
                        </span>
                        <span className="cell-title">
                          <strong>{category.name}</strong>
                          <span>{category.blurb}</span>
                        </span>
                      </div>
                    </td>
                    <td className="mono">/{category.slug}</td>
                    <td className="num">{category.courseCount}</td>
                    <td>
                      <label className="switch">
                        <input
                          type="checkbox"
                          checked={!isHidden}
                          onChange={() => toggleListed(category)}
                          aria-label={`${isHidden ? "List" : "Hide"} ${category.name} in catalogue navigation`}
                        />
                        <span>{isHidden ? "Hidden" : "Listed"}</span>
                      </label>
                    </td>
                    <td>
                      <div className="actions">
                        <RowMenu
                          label={`Actions for ${category.name}`}
                          actions={[
                            { label: "Edit category", icon: Pencil, onSelect: () => openEdit(category) },
                            {
                              label: "View courses",
                              icon: BookOpen,
                              onSelect: () => router.push("/admin/courses"),
                            },
                            {
                              label: isHidden ? "Show in navigation" : "Hide from navigation",
                              icon: isHidden ? Eye : EyeOff,
                              onSelect: () => toggleListed(category),
                            },
                            {
                              label: "Delete category",
                              icon: Trash2,
                              danger: true,
                              separatorBefore: true,
                              onSelect: () => setDeleteTarget(category),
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
                  <td colSpan={5}>
                    <EmptyState
                      icon={<Tag aria-hidden="true" />}
                      title="No categories found"
                      description="Nothing matches that search. Create a category or clear the filter."
                      action={
                        <button type="button" className="btn btn-secondary btn-sm" onClick={() => setQuery("")}>
                          Clear search
                        </button>
                      }
                    />
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        title={editing ? "Edit category" : "New category"}
        description="Categories organize the public catalogue and the filters students use to find courses."
        footer={
          <>
            <button type="button" className="btn btn-secondary" onClick={() => setFormOpen(false)}>
              Cancel
            </button>
            <button type="submit" form="category-form" className="btn btn-primary">
              {editing ? "Save category" : "Create category"}
            </button>
          </>
        }
      >
        <form id="category-form" onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="field">
            <label className="label" htmlFor="cat-name">
              Name
            </label>
            <input
              id="cat-name"
              className="input"
              placeholder="e.g. Product Management"
              aria-invalid={Boolean(errors.name)}
              {...register("name")}
            />
            {errors.name ? <p className="error-text">{errors.name.message}</p> : null}
          </div>

          <div className="field" style={{ marginTop: "var(--space-4)" }}>
            <label className="label" htmlFor="cat-slug">
              Slug
            </label>
            <div className="admin-row" style={{ gap: "var(--space-2)", alignItems: "center" }}>
              <input
                id="cat-slug"
                className="input mono"
                placeholder="product-management"
                aria-invalid={Boolean(errors.slug)}
                {...register("slug")}
              />
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setValue("slug", slugify(watch("name")), { shouldValidate: true })}
              >
                From name
              </button>
            </div>
            {errors.slug ? (
              <p className="error-text">{errors.slug.message}</p>
            ) : (
              <p className="hint">Used in /categories/&lt;slug&gt;. Changing it breaks existing links.</p>
            )}
          </div>

          <div className="field" style={{ marginTop: "var(--space-4)" }}>
            <label className="label" htmlFor="cat-blurb">
              Short description
            </label>
            <textarea
              id="cat-blurb"
              className="textarea"
              placeholder="What belongs in this category?"
              aria-invalid={Boolean(errors.blurb)}
              {...register("blurb")}
            />
            {errors.blurb ? <p className="error-text">{errors.blurb.message}</p> : <p className="hint">Shown on the category tile and page header.</p>}
          </div>

          <fieldset className="field" style={{ marginTop: "var(--space-4)", border: 0, padding: 0 }}>
            <legend className="label">Accent</legend>
            <div className="accent-picker">
              {accentChoices.map((choice) => (
                <label
                  key={choice.value}
                  className="accent-swatch"
                  style={{ "--swatch": choice.value } as CSSProperties}
                >
                  <input type="radio" value={choice.value} {...register("accent")} />
                  <span className="swatch-dot" aria-hidden="true" />
                  <span className="sr-only">{choice.label}</span>
                </label>
              ))}
            </div>
            <p className="hint">Used for the category glyph and accents. Both themes are checked.</p>
          </fieldset>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
        title="Delete category?"
        confirmLabel="Delete category"
        description={deleteTarget ? `“${deleteTarget.name}” will be removed from the catalogue navigation.` : undefined}
      >
        {deleteTarget && deleteTarget.courseCount > 0 ? (
          <p className="admin-callout">
            {deleteTarget.courseCount} published course{deleteTarget.courseCount === 1 ? "" : "s"} are mapped to this
            category. They keep their tag, but the category page stops resolving and students lose this filter.
          </p>
        ) : (
          <p style={{ fontSize: "var(--text-sm)", color: "var(--ink-2)" }}>This cannot be undone.</p>
        )}
      </ConfirmDialog>
    </>
  );
}
