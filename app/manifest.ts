import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Trakivo",
    short_name: "Trakivo",
    description: "A book of record for paid clicks: the redirect, the postback, and the payout stay on one line.",
    start_url: "/",
    display: "standalone",
    background_color: "#e8e2d4",
    theme_color: "#e8e2d4",
    icons: [{ src: "/favicon.ico", sizes: "32x32", type: "image/x-icon" }],
  };
}
