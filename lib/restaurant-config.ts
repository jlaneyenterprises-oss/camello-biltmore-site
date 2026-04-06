export const restaurant = {
  name: "Camello",
  legalName: "Camello Biltmore",
  tagline: "High Style, Low Attitude",
  description:
    "Upscale Mexican restaurant and lounge in Phoenix's Biltmore neighborhood. Chef Julio Mata serves elevated cuisine rooted in Guaymas, Mexico with a theatrical, high-energy atmosphere inspired by Studio 54 and Luis Barragán.",
  cuisine: "Modern Mexican",
  priceRange: "$$$",
  capacity: 150,

  address: {
    street: "2525 E Camelback Rd",
    city: "Phoenix",
    state: "AZ",
    zip: "85016",
    neighborhood: "The Esplanade at Biltmore",
    full: "2525 E Camelback Rd, Phoenix, AZ 85016",
  },

  geo: {
    latitude: 33.5092,
    longitude: -111.9746,
  },

  contact: {
    phone: "(602) 456-9310",
    phoneTel: "+16024569310",
    email: "info@camellobiltmore.com",
    instagram: "https://www.instagram.com/camellobiltmore/",
    facebook: "https://www.facebook.com/camellobiltmore",
  },

  hours: [
    { day: "Monday", open: "11:00 AM", close: "10:00 PM", schema: "Mo 11:00-22:00" },
    { day: "Tuesday", open: "11:00 AM", close: "10:00 PM", schema: "Tu 11:00-22:00" },
    { day: "Wednesday", open: "11:00 AM", close: "10:00 PM", schema: "We 11:00-22:00" },
    { day: "Thursday", open: "11:00 AM", close: "10:00 PM", schema: "Th 11:00-22:00" },
    { day: "Friday", open: "11:00 AM", close: "12:00 AM", schema: "Fr 11:00-00:00" },
    { day: "Saturday", open: "5:00 PM", close: "12:00 AM", schema: "Sa 17:00-00:00" },
    { day: "Sunday", open: "Closed", close: "", schema: "" },
  ],

  openTable: {
    url: "https://www.opentable.com/r/camello-phoenix",
    restaurantId: "camello-phoenix",
  },

  sameAs: [
    "https://www.opentable.com/r/camello-phoenix",
    "https://www.yelp.com/biz/camello-phoenix",
    "https://www.instagram.com/camellobiltmore/",
    "https://www.facebook.com/camellobiltmore",
    "https://www.151hospitality.com/bar-camello",
  ],

  operator: {
    name: "151 Hospitality",
    founders: ["Rick Phillips", "Peter Hearn"],
    url: "https://www.151hospitality.com",
  },

  chef: {
    name: "Julio Mata",
    title: "Executive Chef",
    origin: "Guaymas, Mexico",
    bio: "Chef Julio Mata brings the bold, vibrant flavors of his native Guaymas, Mexico to every dish at Camello. With years of experience in upscale Mexican cuisine, Chef Mata crafts menus that honor traditional Sonoran and Mexican coastal cooking while embracing modern technique. His philosophy centers on sourcing the finest ingredients and letting them speak — moles built from scratch over days, hand-pressed tortillas, and seafood that reflects the Sea of Cortez heritage of his hometown.",
  },

  url: "https://camellobiltmore.com",
} as const;
