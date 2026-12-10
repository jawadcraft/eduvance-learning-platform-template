import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function Stars({ rating, className }: { rating: number; className?: string }) {
  return (
    <span className={cn("stars", className)} role="img" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <Star key={index} className={index + 1 > Math.round(rating) ? "star-muted" : undefined} aria-hidden="true" />
      ))}
    </span>
  );
}

export function RatingLine({ rating, count, className }: { rating: number; count?: number; className?: string }) {
  return (
    <span className={cn("rating-line", className)}>
      <strong>{rating.toFixed(1)}</strong>
      <Stars rating={rating} />
      {typeof count === "number" ? <span>({count.toLocaleString("en-US")})</span> : null}
    </span>
  );
}
