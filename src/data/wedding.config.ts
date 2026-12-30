export type WeddingEvent = {
  name: string;
  subtitle: string;
  date: string;
  time: string;
  schedule: string[];
  start: string;
  durationHours: number;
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
    displayDate: "12 February 2027",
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
      name: "Wedding",
      subtitle: "Dinner and muhurtham",
      description: "Join us for dinner on Friday evening, and stay for the muhurtham at 1:52 AM that night.",
      date: "Fri 12 – Sat 13 February 2027",
      time: "Dinner 8:00 PM (12th) · Muhurtham 1:52 AM (13th)",
      schedule: ["Dinner: Feb 12th, 8:00 PM", "Muhurtham: Feb 13th, 1:52 AM"],
      start: "2027-02-12T20:00:00+05:30",
      durationHours: 8,
      venue: "SVR Convention Hall",
      address: "Guntur, Andhra Pradesh, India",
      dressCode: "Traditional",
      mapUrl: "https://maps.app.goo.gl/JqV2NXpJx7S9oJSQ7",
    },
    {
      name: "Groom’s Reception",
      subtitle: "Celebrating the couple",
      description: "An afternoon of lunch and blessings hosted by the groom's family.",
      date: "14 February 2027",
      time: "11:30 AM",
      venue: "G.K Grand Azit Singh nagar",
      address: "Vijaywada, Andhra Pradesh",
      dressCode: "Festive",
      start: "2027-02-14T11:30:00+05:30",
      durationHours: 4,
      mapUrl: "https://maps.app.goo.gl/KgBr8Wt13FrxdQ9H8",
      schedule: ["Blessings: Feb 14th, 11:30 AM", "Lunch: Feb 14th, 1:00 PM"],
    },
  ] satisfies WeddingEvent[],
};
