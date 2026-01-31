import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Rituel Beauté - Institut de Beauté",
    short_name: "Rituel Beauté",
    description:
      "Institut de beauté à Roche la Molière. Massages, soins du visage, épilations et onglerie.",
    start_url: "/",
    display: "standalone",
    background_color: "#F8F5F1",
    theme_color: "#D4AF37",
    orientation: "portrait",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
