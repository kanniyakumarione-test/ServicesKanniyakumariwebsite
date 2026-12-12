export default function manifest() {
  return {
    name: "SOFTGENZ - Software & Digital Engineering",
    short_name: "SOFTGENZ",
    description:
      "Custom software, AI automation, high-performance websites, SEO, and digital growth systems for businesses worldwide.",
    start_url: "/",
    display: "standalone",
    background_color: "#07080d",
    theme_color: "#07080d",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}

