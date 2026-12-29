export type WeddingEvent = {
  name: string;
  side: "bride" | "groom" | "both";
  phase: "pre" | "wedding" | "post";
  subtitle: string;
  date: string;
  time: string;
  venue: string;
  address: string;
  dressCode?: string;
  description: string;
  mapUrl: string;
};

export const weddingConfig = {
  slug: "chandu-weds-teju",
  couple: {
    bride: "Chennakesavulu",
    groom: "Tejaswini",
    tagline: "Two hearts, one beautiful journey",
    introduction:
      "With the love and blessings of our families, we invite you to be part of the beginning of our forever.",
  },
  family: {
    bride: "Daughter of Mr. Ramanjaneyalu & Mrs. Latha",
    groom: "Son of Mr. Jayaramulu & Mrs. Lakshmi devi",
    invitation:
      "Together with our families, we joyfully invite you to bless the union of Chennakesavulu and Tejaswini and celebrate the moments that bring us together.",
  },
  wedding: {
    date: "2027-02-13T01:52:00+05:30",
    displayDate: "13 February 2027",
    displayTime: "01:52 in the early morning",
    venue: "The SVR Convention Hall",
    address: "Guntur, Andhra Pradesh, India",
    mapUrl: "https://maps.app.goo.gl/JqV2NXpJx7S9oJSQ7",
  },
  contact: {
    // Use country code + number, digits only. Example: 919876543210
    whatsapp: "919876543210",
  },
  theme: {
    name: "royal-heritage",
    primary: "#641c2b",
    gold: "#b68a3a",
    ivory: "#f5ebdd",
    green: "#254c3b",
  },
  events: [
    {
      name: "Pelli koothuru + Haldi",
      side: "bride",      // "bride" | "groom" | "both"
      phase: "pre",       // "pre" | "wedding" | "post"
      subtitle: "A golden morning",
      description: "Turmeric blessings for the bride.",
      date: "11 February 2027",
      time: "6:30 AM",
      venue: "Bride's home",
      address: "Guntur, Andhra Pradesh",
      dressCode: "Yellow",
      mapUrl: "https://maps.google.com",
    },
    {
      name: "Pelli Koduku + Haldi",
      side: "groom",      // "bride" | "groom" | "both"
      phase: "pre",       // "pre" | "wedding" | "post"
      subtitle: "A golden morning",
      description: "Turmeric blessings for the groom.",
      date: "11 February 2027",
      time: "6:30 AM",
      venue: "Groom's home",
      address: "Vijayawada, Andhra Pradesh",
      dressCode: "Yellow",
      mapUrl: "https://maps.google.com",
    },
    {
      name: "Upanayanam / Odugu",
      side: "groom",
      phase: "pre",
      subtitle: "Sacred Thread Ceremony",
      description: "A traditional pre-wedding ritual where the groom receives the sacred thread and elders' blessings.",
      date: "12 February 2027",
      time: "10:00 AM",
      venue: "SVR Convention Hall",
      address: "Guntur, Andhra Pradesh",
      dressCode: "Festive or Traditional attire",
      mapUrl: "https://maps.app.goo.gl/JqV2NXpJx7S9oJSQ7",
    },
    {
      name: "Reception",
      side: "bride",
      phase: "wedding",
      subtitle: "Welcoming the couple",
      description: "Dinner and blessings with both the families.",
      date: "14 February 2027",
      time: "11:30 AM",
      venue: "SVR Convention Hall",
      address: "Guntur, Andhra Pradesh",
      dressCode: "Festive or Traditional attire",
      mapUrl: "https://maps.app.goo.gl/JqV2NXpJx7S9oJSQ7",
    },
    {
      name: "Wedding Ceremony",
      side: "both",
      phase: "wedding",
      subtitle: "The sacred vows",
      date: "13 February 2027",
      time: "01:52 AM",
      venue: "SVR Convention Hall",
      address: "Guntur, Andhra Pradesh, India",
      dressCode: "Traditional attire",
      description:
        "Join us as we exchange our vows and begin a new chapter surrounded by the people we love.",
      mapUrl: "https://maps.app.goo.gl/JqV2NXpJx7S9oJSQ7",
    },
    {
      name: "Varalakshmi Vratam",
      side: "groom",
      phase: "post",
      subtitle: "Varalakshmi pooja and blessings",
      description: "Breakfast and Vratam with the groom's family.",
      date: "14 February 2027",
      time: "08:00 AM",
      venue: "Groom's home",
      address: "Vijaywada, Andhra Pradesh",
      dressCode: "Traditional attire",
      mapUrl: "https://maps.app.goo.gl/KgBr8Wt13FrxdQ9H8",
    },
    {
      name: "Reception",
      side: "groom",
      phase: "post",
      subtitle: "Welcoming the couple",
      description: "Lunch and blessings with the groom's family.",
      date: "14 February 2027",
      time: "11:30 AM",
      venue: "G.K Grand Azit Singh nagar",
      address: "Vijaywada, Andhra Pradesh",
      dressCode: "Festive",
      mapUrl: "https://maps.app.goo.gl/KgBr8Wt13FrxdQ9H8",
    },
  ] satisfies WeddingEvent[],
  gallery: [
    "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=85",
    "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1000&q=85",
    "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=85",
  ],
};
