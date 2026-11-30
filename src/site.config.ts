// ─────────────────────────────────────────────────────────────
//  YOUR SITE SETTINGS — the one file for "who I am"
//  Change these and the header, footer, home page, and browser
//  tab titles all update. (Your bio lives in src/content/pages/about.md)
// ─────────────────────────────────────────────────────────────

export const site = {
  // Shown in the header, footer, and browser tab
  name: "Jon Kolvereid",

  // The big line on the home page. One sentence about what you make.
  tagline: "Creating work that stimulates the ears, moves the feet, and engages the eyes and mind. ",

  // A short paragraph under the tagline
  intro:
    "Jon Kolvereid is an aspiring music producer from Colorado with a growing interest in sound visualization software.",

  // Used by search engines and when your link is shared (keep it under ~160 characters)
  description: "Portfolio of Jon Kolvereid",

  // Shown in the footer. Delete the line if you'd rather not show an email.
  email: "jonkolvereid@gmail.com",

  // Top navigation. Add a page to src/pages/, then add a line here to link to it.
  nav: [
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
  ],

  // Footer links. Add, remove, or rename freely.
  social: [
    { label: "Instagram", url: "https://instagram.com/" },
    { label: "Vimeo", url: "https://vimeo.com/" },
  ],
};
