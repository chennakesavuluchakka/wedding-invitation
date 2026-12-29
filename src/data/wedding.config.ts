export type WeddingEvent = {
  name: string;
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
    venue: "The Grand Celebration Hall",
    address: "Hyderabad, Telangana, India",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Hyderabad",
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
      name: "Haldi",
      subtitle: "A golden beginning",
      date: "13 February 2027",
      time: "10:00 AM",
      venue: "Family Residence",
      address: "Hyderabad, Telangana",
      dressCode: "Yellow and festive",
      description:
        "A morning of turmeric, laughter and blessings as our families come together to celebrate.",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Hyderabad",
    },
    {
      name: "Wedding Ceremony",
      subtitle: "The sacred vows",
      date: "14 February 2027",
      time: "10:30 AM",
      venue: "The Grand Celebration Hall",
      address: "Hyderabad, Telangana, India",
      dressCode: "Traditional attire",
      description:
        "Join us as we exchange our vows and begin a new chapter surrounded by the people we love.",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Hyderabad",
    },
    {
      name: "Reception",
      subtitle: "An evening of celebration",
      date: "14 February 2027",
      time: "7:00 PM",
      venue: "The Grand Celebration Hall",
      address: "Hyderabad, Telangana, India",
      dressCode: "Festive formal",
      description:
        "An evening filled with warm wishes, wonderful company and happy memories.",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Hyderabad",
    },
  ] satisfies WeddingEvent[],
  gallery: [
    "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=85",
    "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1000&q=85",
    "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=85",
  ],
};
