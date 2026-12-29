import type { MetadataRoute } from "next";
import { organizationName, siteDescription } from "@/app/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: organizationName,
    short_name: "NT",
    description: siteDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#101014",
    theme_color: "#101014",
    lang: "hu",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
