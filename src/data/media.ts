import { asset } from "@/lib/site";

/**
 * Media layer · openly licensed photography stored in /public/images.
 * Full credits live in public/images/ATTRIBUTION.md.
 */
export const courseImages: Record<string, string> = {
  "crs-1": asset("/images/design-systems.jpg"),
  "crs-2": asset("/images/data-storytelling.jpg"),
  "crs-3": asset("/images/nextjs-engineering.jpg"),
  "crs-4": asset("/images/behavioral-economics.jpg"),
  "crs-5": asset("/images/brand-voice.jpg"),
  "crs-6": asset("/images/linear-algebra.jpg"),
  "crs-7": asset("/images/ai-products.jpg"),
  "crs-8": asset("/images/financial-modeling.jpg"),
  "crs-9": asset("/images/psychology-learning.jpg"),
  "crs-10": asset("/images/public-speaking.jpg"),
  "crs-11": asset("/images/spanish.jpg"),
  "crs-12": asset("/images/creative-writing.jpg"),
};

export const blogImages: Record<string, string> = {
  Learning: asset("/images/psychology-learning.jpg"),
  Design: asset("/images/design-systems.jpg"),
  Data: asset("/images/data-storytelling.jpg"),
  Product: asset("/images/ai-products.jpg"),
  Teaching: asset("/images/public-speaking.jpg"),
  Careers: asset("/images/editorial-campus.jpg"),
};

export const editorialImages = {
  library: asset("/images/editorial-library.jpg"),
  campus: asset("/images/editorial-campus.jpg"),
};

export const courseImage = (courseId: string): string | undefined => courseImages[courseId];
export const blogImage = (category: string): string => blogImages[category] ?? blogImages.Learning;
