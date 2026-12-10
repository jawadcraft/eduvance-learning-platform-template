import Image from "next/image";
import type { BlogPost } from "@/types";
import { blogImage } from "@/data/media";
import { cn } from "@/lib/utils";

export function BlogCover({ post, index, className }: { post: BlogPost; index: number; className?: string }) {
  const image = blogImage(post.category);
  return (
    <div className={cn("blog-cover has-image", className)} aria-hidden="true">
      <Image src={image} alt="" fill sizes="(max-width: 700px) 100vw, 520px" className="cover-photo" />
    </div>
  );
}
