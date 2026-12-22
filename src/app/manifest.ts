import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Jonna, an AI character",
    short_name: "Jonna",
    start_url: "/",
    display: "standalone",
    background_color: "#f3efe6",
    theme_color: "#0f4a4a",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
