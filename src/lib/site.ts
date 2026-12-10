/**
 * One place for the public identity of this project.
 * Used by metadata, the header, the footer, and the README.
 */
export const AUTHOR = {
  name: "Jawad Iftikhar",
  site: "https://www.jawadiftikhar.com",
  contact: "https://www.jawadiftikhar.com#contact",
  email: "hello@jawadiftikhar.com",
  whatsapp: "+923076987496",
  whatsappHref: "https://wa.me/923076987496",
  projects: "https://www.jawadiftikhar.com/projects",
};

export const GITHUB_OWNER = "jawadiftikhar-dev";
export const REPO_NAME = "eduvance-learning-platform";
export const GITHUB_URL = `https://github.com/${GITHUB_OWNER}/${REPO_NAME}`;
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? `https://${GITHUB_OWNER}.github.io/${REPO_NAME}`;

/** Prefix for files in /public when the site is served from a GitHub Pages project path. */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const asset = (path: string): string => `${BASE_PATH}${path}`;
