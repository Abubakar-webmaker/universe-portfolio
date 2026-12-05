export const locations = {
  asia: {
    id: "asia",
    name: "Asia",
    latitude: 30,
    longitude: 70,
    eyebrow: "01 — THE PERSON",
    title: "ABUBAKAR",
    description: "Full Stack Developer",
    image: "/images/abubakar.png",
  },

  europe: {
    id: "europe",
    name: "Europe",
    latitude: 48,
    longitude: 12,
    eyebrow: "02 — THE STORY",
    title: "Building for the web",
    description:
      "I build modern software experiences with a focus on engineering, technology and thoughtful design.",
  },

  america: {
    id: "america",
    name: "North America",
    latitude: 38,
    longitude: -97,
    eyebrow: "03 — LET'S CONNECT",
    title: "Let's build something",
    description: "Explore my work and get in touch.",
    actions: [
      { label: "View My Work", href: "#work" },
      { label: "Contact Me", href: "mailto:hello@example.com" },
    ],
  },
} as const;