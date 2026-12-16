export const wedding = {
  couple: {
    firstNameOne: "Anjo",
    firstNameTwo: "Leanda",
    displayNames: "Anjo & Leanda",
    monogram: "A L",
  },
  date: {
    // ISO 8601 with an explicit timezone. Update this for the real event.
    iso: "2027-07-25T16:00:00+05:30",
    display: "January 17, 2027",
    weekday: "SUNDAY",
    time: "4:00 PM",
  },
  venue: {
    name: "The Garden Estate",
    city: "BROOKLYN, NEW YORK",
    address: "123 Garden Lane, Brooklyn, NY",
    mapUrl: "https://maps.google.com/",
  },
  cover: {
    eyebrow: "TOGETHER WITH THEIR FAMILIES",
    invitationLine: "JOYFULLY INVITE YOU TO CELEBRATE",
    buttonLabel: "OPEN INVITATION",
    // Replace with an approved photo from your own shoot.
    image:
      "/images/save-the-date-cover.jpeg",
  },
  images: {
    hero: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2200&q=85",
    story: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1100&q=85",
    couple: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1400&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1519225421980-715cb0215adeed?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?auto=format&fit=crop&w=1000&q=85",
    ],
  },
  story: {
    eyebrow: "A LITTLE ABOUT US",
    title: "The beginning of forever",
    paragraphs: [
      "Somewhere between ordinary days and unexpected moments, our paths found their way to each other. What began as a simple hello slowly became our favourite story.",
      "Now, surrounded by the people who have made our lives beautiful, we cannot wait to begin this next chapter with you by our side.",
    ],
  },
  rsvp: {
    deadline: "PLEASE RESPOND BY JUNE 25, 2027",
    email: "hello@example.com",
  },
} as const;
