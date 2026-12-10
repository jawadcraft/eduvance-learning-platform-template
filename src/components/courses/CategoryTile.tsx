import Link from "next/link";
import {
  BarChart3,
  Brain,
  Briefcase,
  Code2,
  Globe2,
  Megaphone,
  Mic,
  Palette,
  PenLine,
  Sigma,
  Sparkles,
  Wallet,
} from "lucide-react";
import type { Category } from "@/types";
import type { CSSProperties } from "react";

const icons: Record<string, typeof Palette> = {
  palette: Palette,
  code: Code2,
  chart: BarChart3,
  briefcase: Briefcase,
  megaphone: Megaphone,
  sigma: Sigma,
  brain: Brain,
  globe: Globe2,
  pen: PenLine,
  mic: Mic,
  wallet: Wallet,
  sparkles: Sparkles,
};

export function CategoryTile({ category }: { category: Category }) {
  const Icon = icons[category.icon] ?? Sparkles;
  return (
    <Link
      href={`/categories/${category.slug}`}
      className="category-tile"
      style={{ "--cat-accent": category.accent } as CSSProperties}
    >
      <span className="category-glyph" aria-hidden="true">
        <Icon />
      </span>
      <span className="category-name">{category.name}</span>
      <span className="category-blurb">{category.blurb}</span>
      <span className="category-count">
        {category.courseCount} {category.courseCount === 1 ? "course" : "courses"}
      </span>
    </Link>
  );
}
