export type StoryMoment = { date: string; title: string; description: string; image: string; imageAlt: string };
export type WeddingTimelineItem = { time: string; label: string; description: string };
export type GalleryImage = { src: string; alt: string; caption: string };
const image = (id: string, width = 1100) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`;

export const wedding = {
  brideName: "Aushalya Sesmi", groomName: "[Groom Name]", date: "2027-08-21T15:30:00+05:30",
  dateLong: "Saturday, 21 August 2027", dateShort: "21 · 08 · 2027", year: "2027",
  ceremonyTime: "3:30 in the afternoon", receptionTime: "6:00 in the evening",
  venueName: "The Garden Pavilion", venueAddress: "Venue details to follow · Colombo, Sri Lanka",
  mapsUrl: "https://maps.google.com/?q=Colombo%2C+Sri+Lanka", contactEmail: "celebrate@example.com",
  message: "With hearts full of love and gratitude, we invite you to be part of one of the most meaningful days of our lives. Your presence and blessings will make our special day even more memorable.",
  images: { hero: image("photo-1519741497674-611481863552", 2400), bride: image("photo-1532712938310-34cb3982ef74", 900), groom: image("photo-1537633552985-df8429e8048b", 900), venue: image("photo-1519167758481-83f550bb49b3", 1400) },
  story: [
    { date: "Where it began", title: "A chance meeting", description: "Some of life's loveliest chapters begin quietly. One unexpected conversation became the start of a story neither of us knew we were waiting for.", image: image("photo-1520857014576-2c4f4c972b57"), imageAlt: "A couple walking together through a leafy garden" },
    { date: "The first chapter", title: "Our first date", description: "An afternoon that passed far too quickly, filled with easy laughter and the feeling that we had known each other much longer.", image: image("photo-1523438885200-e635ba2c371e"), imageAlt: "A couple sharing a quiet moment outdoors" },
    { date: "Growing together", title: "A life in little moments", description: "Through new places, familiar rituals, and all the in-between days, we found our favourite place was simply beside each other.", image: image("photo-1511285560929-80b456fea0bc"), imageAlt: "A joyful couple celebrating together" },
    { date: "The question", title: "A promise for always", description: "A heartfelt question, an answer through happy tears, and a promise to keep choosing one another, every day.", image: image("photo-1519741497674-611481863552"), imageAlt: "A romantic wedding moment beneath the trees" },
    { date: "The next chapter", title: "Our forever begins", description: "Now, surrounded by the people who have been part of our story, we cannot wait to begin this beautiful new chapter together.", image: image("photo-1464366400600-7168b8af9bc3"), imageAlt: "An elegant wedding table decorated with flowers" },
  ] satisfies StoryMoment[],
  timeline: [
    { time: "3:00 PM", label: "Guest arrival", description: "Welcome drinks in the garden" },
    { time: "3:30 PM", label: "Poruwa ceremony", description: "A blessing for the couple" },
    { time: "4:15 PM", label: "Wedding ceremony", description: "The exchange of vows" },
    { time: "5:00 PM", label: "Photography", description: "A little time for photographs" },
    { time: "6:00 PM", label: "Dinner & reception", description: "A meal shared with loved ones" },
    { time: "7:30 PM", label: "Celebrations", description: "Music, dancing, and good wishes" },
  ] satisfies WeddingTimelineItem[],
  gallery: [
    { src: image("photo-1519741497674-611481863552", 1200), alt: "A tender wedding moment outdoors", caption: "A quiet kind of magic" },
    { src: image("photo-1537633552985-df8429e8048b", 1000), alt: "A joyful couple sharing a smile", caption: "The way you look at me" },
    { src: image("photo-1523438885200-e635ba2c371e", 1000), alt: "A couple in a sunlit garden", caption: "Somewhere in the sunshine" },
    { src: image("photo-1464366400600-7168b8af9bc3", 1200), alt: "A floral table setting for an intimate wedding", caption: "Gathered around the table" },
    { src: image("photo-1511285560929-80b456fea0bc", 1000), alt: "A couple celebrating their love", caption: "Our favourite people" },
  ] satisfies GalleryImage[],
};
