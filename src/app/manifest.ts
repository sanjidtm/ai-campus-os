import type { MetadataRoute } from "next";
import { INSTITUTION_CONFIG } from "@/config/institution";
import { SITE_CONFIG } from "@/config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_CONFIG.appName} (${SITE_CONFIG.phaseLabel})`,
    short_name: SITE_CONFIG.appName,
    description: INSTITUTION_CONFIG.tagline,
    start_url: "/",
    display: "standalone",
    background_color: "#F4F7FA",
    theme_color: "#102A43",
    lang: "en",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
