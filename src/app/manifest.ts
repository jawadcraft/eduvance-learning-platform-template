import type { MetadataRoute } from "next";
import { BASE_PATH } from "@/lib/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "EDUVANCE - Free LMS & Dashboard Template",
    short_name: "EDUVANCE",
    description:
      "A free, open-source learning management system and dashboard template built with Next.js.",
    start_url: BASE_PATH || "/",
    display: "standalone",
    background_color: "#F5F3EC",
    theme_color: "#235C46",
    icons: [
      {
        src: `${BASE_PATH}/icon.svg`,
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
