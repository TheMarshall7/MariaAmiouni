/** Details taken from the Stamps Tours booking page on November 30, 2026. */
export const EGYPT_BOOKING_URL =
  "https://www.stampstours.com/products/a-pilgrimage-through-the-mother-of-the-world-egypt-with-maria-amiouni?_pos=1&_sid=868d2e218&_ss=r";

export const EGYPT_FACTS = [
  { label: "Dates", value: "Dec 11 to 17, 2026" },
  { label: "Length", value: "7 days" },
  { label: "Pace", value: "Low intensity" },
  { label: "From", value: "€4,490" },
];

export const EGYPT_ROUTE = [
  { city: "Cairo", note: "The pyramids and the Sphinx" },
  { city: "Aswan", note: "Isis and the sacred waters" },
  { city: "Luxor", note: "Temples of power" },
];

export const EGYPT_ITINERARY = [
  {
    day: "Day 1",
    date: "Fri, Dec 11",
    title: "Arrival and welcome",
    place: "Cairo",
    image: { src: "/egypt/hyatt-courtyard.jpg", alt: "Hotel courtyard in the evening" },
    moments: ["Private transfer from the airport to your hotel", "Time to settle in and land after travel", "Opening circle and intention setting", "Welcome dinner together"],
  },
  {
    day: "Day 2",
    date: "Sat, Dec 12",
    title: "Awakening ancient wisdom",
    place: "Cairo to Aswan",
    image: { src: "/egypt/sphinx.jpg", alt: "The Sphinx with a pyramid behind" },
    moments: ["Private access inside the Great Pyramid", "Time with the Sphinx", "Afternoon flight to Aswan", "Board your private Dahabeya and have dinner on the Nile"],
  },
  {
    day: "Day 3",
    date: "Sun, Dec 13",
    title: "Isis and sacred waters",
    place: "Aswan",
    image: { src: "/egypt/nile-gate.jpg", alt: "A stone gateway beside the Nile" },
    moments: ["Early start for sunrise at the Isis Gate", "Philae Temple, dedicated to Isis", "Sail the Nile through the afternoon", "Kom Ombo Temple, then dinner under the stars"],
  },
  {
    day: "Day 4",
    date: "Mon, Dec 14",
    title: "The path forward",
    place: "Edfu",
    image: { src: "/egypt/hieroglyphs.jpg", alt: "A hand resting on carved hieroglyphs" },
    moments: ["A gentle breakfast on the river", "Edfu Temple, dedicated to Horus", "Sail on towards Luxor", "Open time to rest, journal and gather"],
  },
  {
    day: "Day 5",
    date: "Tue, Dec 15",
    title: "Temples of power",
    place: "Luxor",
    image: { src: "/egypt/temple-doorway.jpg", alt: "Looking through tall temple doorways" },
    moments: ["Sail into Luxor", "Karnak Temple", "Luxor Temple", "Evening reflection and integration"],
  },
  {
    day: "Day 6",
    date: "Wed, Dec 16",
    title: "Sacred feminine wisdom",
    place: "Luxor",
    image: { src: "/egypt/balloons.jpg", alt: "Hot air balloons over the desert at sunrise" },
    moments: ["Optional sunrise hot air balloon over Luxor", "Deir El-Shelwit, a lesser known sacred site", "Hatshepsut Temple", "Time for reflection and connection"],
  },
  {
    day: "Day 7",
    date: "Thu, Dec 17",
    title: "Closing the journey",
    place: "Dendera to Cairo",
    image: { src: "/egypt/temple-columns.jpg", alt: "Painted temple columns and ceiling" },
    moments: ["Check out of the Dahabeya", "Dendera Temple", "Final group lunch", "Fly to Cairo for your departure"],
  },
  {
    day: "Optional",
    date: "Fri, Dec 18",
    title: "Integration day",
    place: "Cairo",
    image: { src: "/egypt/hyatt-pool.jpg", alt: "Hotel pool in Cairo" },
    moments: ["Breakfast at your Cairo hotel", "Optional visit to the Grand Egyptian Museum", "Free time to rest and reflect", "Private airport transfer"],
  },
];

export const EGYPT_STAYS = [
  {
    nights: "1 night",
    name: "Hyatt Regency Cairo West",
    kind: "5 star hotel near the Giza Pyramids",
    photos: ["hyatt-courtyard", "hyatt-pool"],
    meals: "Bed, breakfast and dinner",
  },
  {
    nights: "5 nights",
    name: "El Nur Dahabiya",
    kind: "Traditional twin masted sailing boat on the Nile",
    photos: ["dahabiya", "deck-seating", "deck-walk", "deck-lounge", "cabin"],
    meals: "Soft all inclusive",
  },
];

export const EGYPT_INCLUDED = [
  "All pilgrimage experiences with Maria, including circles, ritual and sacred site guidance",
  "Private transport and flights within Egypt",
  "6 nights of accommodation, in Cairo and on the Nile",
  "Meals as listed in the itinerary",
  "All listed temple and site visits, with entrance fees",
  "Local guides and Stamps Tours team support",
];

export const EGYPT_NOT_INCLUDED = [
  "International flights",
  "Visa or entry documents",
  "Optional activities, including the hot air balloon and museum visit",
  "Meals not listed in the itinerary",
  "Personal expenses and tips",
  "Optional extra night in Cairo",
];


export const EGYPT_GALLERY = [
  { src: "/egypt/balloons.jpg", alt: "Hot air balloons over the desert at sunrise" },
  { src: "/egypt/temple-approach.jpg", alt: "Travellers walking towards a temple" },
  { src: "/egypt/dahabiya.jpg", alt: "A Dahabiya sailing on the Nile" },
  { src: "/egypt/temple-columns.jpg", alt: "Painted temple columns and ceiling" },
  { src: "/egypt/balloon-ride.jpg", alt: "Enjoying the view from a balloon basket" },
  { src: "/egypt/temple-doorway.jpg", alt: "Looking through tall temple doorways" },
];
