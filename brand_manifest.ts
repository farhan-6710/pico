// Brand manifest: the single source of truth for brand values.
// Plain data only: no logic and no secrets. Unknown values are "TBD".
// globals.css mirrors the brand colours and fonts as theme tokens; keep the two in sync.

export const BRAND = {
  name: "Pico",
  tagline: "Create Beautiful App Icons with Ease",
  taglineAccent: "Icons with Ease",
  description: "Professional icon editor with layer-based editing, real-time preview, and one-click export for iOS and Android.",
  shortDescription: "Professional app icon editor for everyone.",
  siteUrl: "https://pico-teal.vercel.app",
  seo: {
    title: "Pico - Create Beautiful App Icons with Ease",
    titleTemplate: "%s | Pico",
    description: "Professional icon editor for creating stunning iOS and Android app icons. Layer-based editing, real-time preview, and one-click export.",
    locale: "en_US",
    keywords: [
      "app icon maker",
      "app icon generator",
      "icon editor",
      "iOS app icon",
      "Android app icon",
      "adaptive icon",
      "icon exporter",
      "Pico",
    ],
    themeColor: "#121212",
    image: {
      url: "/brand/share-card.jpg",
      width: 1200,
      height: 630,
      alt: "Pico: Create Beautiful App Icons with Ease. An app icon shown as iOS squircle and Android circle previews, pico-teal.vercel.app.",
    },
  },
  logo: {
    icon: "/Pico-icon.png",
    favicon: {
      light: "/brand/favicon-light.png",
      dark: "/brand/favicon-dark.png",
    },
    appleTouch: "/brand/apple-icon.png",
  },
  support: {
    heading: "Help Us Grow 🌱",
    blurb: "Pico is free, no ads, no subscriptions. Your support helps us continue growing.",
    url: "https://buymeacoffee.com/picons",
  },
  author: {
    name: "Farhan Ahmed",
    url: "https://farhan-dev-three.vercel.app/",
  },
  storage: {
    editorKey: "pico-editor",
  },
  demoUrl: "Pico.app/editor",
  audience: "People who need iOS and Android app icons, without design software",
  voice: {
    use: "TBD",
    avoid: "TBD",
  },
  colours: {
    primary: "#71bf58",
    themeDark: "#121212",
  },
  fonts: {
    sans: "Afacad",
  },
  contact: {
    email: "TBD",
  },
  socials: "TBD",
} as const;

export type Brand = typeof BRAND;
