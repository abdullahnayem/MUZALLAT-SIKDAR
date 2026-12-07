import type { MetadataRoute } from "next";
import { site } from "@/data/site";

// Generated once at build time (static export).
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.name,
    description:
      "Pergolas, car parking shades, awnings, steel structures and stage doors in Kuwait.",
    start_url: "/",
    display: "browser",
    background_color: "#070707",
    theme_color: "#070707",
    icons: [
      { src: "/icon.png", type: "image/png", sizes: "any" },
      { src: "/apple-icon.png", type: "image/png", sizes: "any" },
    ],
  };
}
