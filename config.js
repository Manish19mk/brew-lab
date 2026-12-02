/*
 * BREW LAB — CUSTOMER CONFIGURATION
 * Edit this file to adapt the template for a new business.
 * Keep index.html and config.js in the same folder.
 */
window.BREW_LAB_CONFIG = {
  // BRAND
  name: "Brew Lab",
  tagline: "Coffee & Fermentation",
  eyebrow: "Specialty coffee · Fermentation · Brooklyn",
  preloaderBrandHtml: "Brew <em>Lab</em>",
  heroTitleHtml: '<span class="line"><span>Brew</span></span><span class="line line-2"><span><em>Lab<span class="dot">.</span></em></span></span>',

  // BUSINESS DETAILS
  locationShort: "Wythe Ave, Brooklyn",
  addressHtml: "68 Wythe Avenue<br>Brooklyn, NY 11249",
  footerAddressHtml: "68 Wythe Avenue<br>Brooklyn, NY 11249<br>Tue–Sun, from 07:00",
  coordinates: "40.7128° N / 74.0060° W",
  heroHours: "Tue–Sun / 07:00–18:00",
  copyright: "© 2026 Brew Lab Coffee Co.",
  footerCredit: "Made in Brooklyn with too much caffeine.",
  metaDescription: "Brew Lab is a specialty coffee laboratory in Brooklyn. Small-lot roasting, precision extraction, and experiments you can drink.",

  // HERO COPY
  heroCopy: "A coffee laboratory on Wythe Avenue. We roast small lots, measure every variable, and serve the results — no shortcuts, no syrup, no ceremony.",

  // THEME — use valid CSS colour values.
  theme: {
    "--bg": "#0a0705",
    "--bg-2": "#110b07",
    "--cream": "#f3e7d6",
    "--cream-dim": "#c7b6a3",
    "--muted": "#8d7b69",
    "--accent": "#d9a066",
    "--accent-2": "#ecc79c",
    "--ink": "#171009"
  },

  // MENU — the current design supports six items.
  menu: [
    { name: "Espresso Tonic", description: "Cascara · Lime · Sparkling", price: "$6", accent: "#e3a96b" },
    { name: "Nitro Cold Brew", description: "Cacao · Velvet · No sugar", price: "$7", accent: "#c98a5c" },
    { name: "V60 Single Origin", description: "Bergamot · Honey · Jasmine", price: "$8", accent: "#eac79a" },
    { name: "Cascara Fizz", description: "Hibiscus · Cherry · Soda", price: "$6", accent: "#d9796a" },
    { name: "Brown Butter Latte", description: "Toasted · Sea salt · Muscovado", price: "$7", accent: "#d9a066" },
    { name: "Tasting Flight", description: "Three pours · One origin · 90ml", price: "$14", accent: "#b9a58b" }
  ],

  // OPENING HOURS — three rows are currently provided in the design.
  hours: [
    { days: "Mon", hours: "Closed" },
    { days: "Tue — Fri", hours: "07:00 — 18:00" },
    { days: "Sat — Sun", hours: "08:00 — 19:00" }
  ],

  // LINKS — enter real destinations before publishing.
  bookingUrl: "",
  directionsUrl: "",
  social: {
    instagram: "",
    youtube: "",
    arena: "",
    spotify: ""
  },

  // HTTPS endpoint accepting JSON { "email": "customer@example.com" }.
  // Never put private API keys in this public browser-side file.
  newsletterEndpoint: ""
};
