/** Tutti i dati del club in un posto solo: per aggiornare contatti o pista basta modificare qui. */
export const site = {
  name: "Avioclub Montalto",
  url: "https://avioclubmontalto.it",
  tagline:
    "Dove il volo incontra emozione e paesaggi incantati alle porte della Valle d’Aosta.",
  address: {
    street: "Regione Ghiare",
    postalCode: "10016",
    city: "Montalto Dora",
    province: "TO",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Avioclub+Montalto%2C+Regione+Ghiare%2C+10016+Montalto+Dora+TO",
  runway: {
    designators: ["14", "32"],
    length: "Oltre 800 metri",
    coordinates: "45° 29,230′ N – 07° 50,630′ E",
    lat: 45.487167,
    lon: 7.843833,
  },
  email: "info@avioclubmontalto.it",
  president: {
    name: "Enrico Boscolo",
    role: "Presidente dell’aeroclub",
    phone: "+39 340 492 3893",
  },
} as const;

export const telHref = (phone: string) => `tel:${phone.replace(/\s/g, "")}`;
