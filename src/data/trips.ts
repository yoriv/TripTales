import type { Budget, Destination, Mood, Post, Tag } from "../types";

/* ------------------------------------------------------------------ *
 *  TripTales seed content
 *  Everything the app shows lives in this one file — edit freely.
 *  (No backend yet: posts written in the app are kept in localStorage.)
 * ------------------------------------------------------------------ */

const unsplash = (id: string) => `https://images.unsplash.com/${id}`;

/* ——— Moods (order = picker order, score = 1–5 for averages) ——— */
export const MOODS: Mood[] = [
  { id: "awe", emoji: "🤩", label: "Awe-struck", score: 5 },
  { id: "smitten", emoji: "🥰", label: "Smitten", score: 4.4 },
  { id: "joyful", emoji: "😄", label: "Joyful", score: 4 },
  { id: "mellow", emoji: "😌", label: "Mellow", score: 3.2 },
  { id: "chaotic", emoji: "😅", label: "Chaotic", score: 2.2 },
  { id: "meh", emoji: "🥱", label: "Underwhelmed", score: 1.2 },
];

/* ——— "Loved" tags ——— */
export const TAGS: Tag[] = [
  { id: "food", emoji: "🍜", label: "Food" },
  { id: "views", emoji: "🌅", label: "Views" },
  { id: "people", emoji: "🫶", label: "People" },
  { id: "adventure", emoji: "🧭", label: "Adventure" },
  { id: "culture", emoji: "🏛️", label: "Culture" },
  { id: "nightlife", emoji: "🍸", label: "Nightlife" },
];

/* ——— Budget ranges (per person, whole trip) ——— */
export const BUDGETS: Budget[] = [
  { id: "shoestring", symbol: "$", label: "Under $300", hint: "Hostels, street food, trams" },
  { id: "comfortable", symbol: "$$", label: "$300 – $700", hint: "Guesthouses, a nice dinner or two" },
  { id: "treat", symbol: "$$$", label: "$700 – $1,500", hint: "Boutique stays and slow days" },
  { id: "lifetime", symbol: "$$$$", label: "$1,500+", hint: "The once-in-a-lifetime splurge" },
];

/* ——— Destinations ——— */
export const SEED_DESTINATIONS: Destination[] = [
  {
    id: "lisbon",
    name: "Lisbon",
    country: "Portugal",
    tagline: "Seven hills, orange roofs, and custard tarts worth the climb.",
    cover: unsplash("photo-1559597340-f90d0f1db623"),
  },
  {
    id: "kyoto",
    name: "Kyoto",
    country: "Japan",
    tagline: "Lantern-lit alleys, mossy gardens, and the art of going slowly.",
    cover: unsplash("photo-1624253321171-1be53e12f5f4"),
  },
  {
    id: "mexico-city",
    name: "Mexico City",
    country: "Mexico",
    tagline: "A sprawling city that runs on tacos, murals, and noise.",
    cover: unsplash("photo-1775264049146-084e182f1bbd"),
  },
  {
    id: "marrakech",
    name: "Marrakech",
    country: "Morocco",
    tagline: "Chaos in the souk, calm on the rooftop, mint tea in between.",
    cover: unsplash("photo-1758621664490-d144666a1488"),
  },
  {
    id: "tbilisi",
    name: "Tbilisi",
    country: "Georgia",
    tagline: "Leaning balconies, riverside light, and feasts you won't forget.",
    cover: unsplash("photo-1603698873304-b052340d9719"),
  },
];

/* ——— 12 tales, in feed order ——— */
export const SEED_POSTS: Post[] = [
  {
    id: "kyoto-temples",
    destinationId: "kyoto",
    title: "Temples at 7am, silence for free",
    opinion:
      "Everyone says Fushimi Inari at sunrise, and they're right. But my real tip is the small temples between the big ones: empty gravel gardens, moss, one monk sweeping. I spent an hour on a bench doing nothing. Best hour ever.",
    mood: "awe",
    tags: ["culture", "views"],
    budget: "treat",
    skipTip:
      "Skip the crowded bamboo grove. The quiet temple garden two stops away is free and has zero selfie sticks.",
    photos: [
      { src: unsplash("photo-1624253321171-1be53e12f5f4"), alt: "A wooden pagoda glowing at golden hour above a Kyoto street" },
      { src: unsplash("photo-1582603455714-a46aaf41e5d9"), alt: "A golden temple reflected in a still pond in Kyoto" },
      { src: unsplash("photo-1578469645742-46cae010e5d4"), alt: "A red pagoda above a stone terrace with blue sky behind it" },
      { src: unsplash("photo-1752548016951-1ff2813cf6bb"), alt: "A steaming bowl of ramen with pork and greens" },
    ],
    author: { name: "Kenji Watanabe", handle: "@kenji.kyoto", initials: "KW", colors: ["#F2A93B", "#E4572E"] },
    tripType: "Solo trip",
    dateLabel: "2 days ago",
    likes: 1284,
  },
  {
    id: "lisbon-sunrise",
    destinationId: "lisbon",
    title: "Solo sunrise on the miradouro",
    opinion:
      "Woke at 6am, grabbed a still-warm pastel de nata, and had the whole viewpoint to myself. Lisbon doesn't really wake up before eight — use that hour. The light on those orange roofs is worth the jet lag alone.",
    mood: "awe",
    tags: ["views", "food", "culture"],
    budget: "shoestring",
    skipTip:
      "Skip the tuk-tuk tour. The 28 tram does the same hills for pocket change and locals actually ride it.",
    photos: [
      { src: unsplash("photo-1501927023255-9063be98970c"), alt: "Sunrise light over the orange roofs of Lisbon" },
      { src: unsplash("photo-1536663815808-535e2280d2c2"), alt: "A white church and terracotta rooftops above the Tagus river" },
      { src: unsplash("photo-1591107576521-87091dc07797"), alt: "Golden pastel de nata custard tarts on a tray" },
    ],
    author: { name: "Maya Chen", handle: "@mayawanders", initials: "MC", colors: ["#2A9D8F", "#264653"] },
    tripType: "Solo trip",
    dateLabel: "4 days ago",
    likes: 486,
  },
  {
    id: "marrakech-riad",
    destinationId: "marrakech",
    title: "Sunset on a riad rooftop, mint tea in hand",
    opinion:
      "Call to prayer echoing across the medina as the light turned honey-colored is a core memory. Our riad poured mint tea sweeter than dessert and never rushed us. Chaos at street level, calm one floor up. Stay in the old town.",
    mood: "smitten",
    tags: ["views", "culture", "food"],
    budget: "treat",
    skipTip:
      "Skip the guided souk tour that starts with a carpet demo. Haggle on your own: start at a third of the first price and smile.",
    photos: [
      { src: unsplash("photo-1758621664490-d144666a1488"), alt: "An ornate keyhole arch framing a Marrakech riad courtyard and pool" },
      { src: unsplash("photo-1778752780859-c76c4cadccd3"), alt: "Carved plaster and zellige tilework in a Moroccan courtyard" },
      { src: unsplash("photo-1775769386688-589512f012af"), alt: "Cones of colorful spices piled high in a souk" },
    ],
    author: { name: "Yasmine El Amrani", handle: "@yasmine.elsewhere", initials: "YE", colors: ["#E76F51", "#9C3D54"] },
    tripType: "Couple trip",
    dateLabel: "5 days ago",
    likes: 902,
  },
  {
    id: "tbilisi-feast",
    destinationId: "tbilisi",
    title: "A Georgian feast we still talk about",
    opinion:
      "Georgia doesn't do small meals. A tiny cellar brought khinkali, khachapuri and wine nobody ordered, then toasted us for twenty minutes. Soon we were singing with the next table. Come for the mountains, stay for the table.",
    mood: "joyful",
    tags: ["food", "people", "nightlife"],
    budget: "comfortable",
    skipTip:
      "Skip the wine-tasting bus from the main square. The family-run cellars in the old town pour better wine and tell better stories.",
    photos: [
      { src: unsplash("photo-1762206083047-d83b6db1f757"), alt: "A plate of Georgian khinkali dumplings on a patterned tablecloth" },
      { src: unsplash("photo-1790498943034-4bc40b444032"), alt: "A boat-shaped khachapuri bread with a runny egg yolk" },
      { src: unsplash("photo-1773389061406-5eaedaad50d5"), alt: "Two women walking across a Tbilisi bridge with cable cars overhead" },
    ],
    author: { name: "Nino Beridze", handle: "@nino.travels", initials: "NB", colors: ["#B56576", "#6D597A"] },
    tripType: "Friends trip",
    dateLabel: "1 week ago",
    likes: 341,
  },
  {
    id: "mexico-tacos",
    destinationId: "mexico-city",
    title: "Tacos, murals, and the best street corner",
    opinion:
      "Mexico City runs on food and noise — the highest compliment I can pay it. We followed al pastor smoke to a corner stand in Roma and ate tacos off paper plates beside strangers. Three days in, I was calling the waiter 'amigo'.",
    mood: "joyful",
    tags: ["food", "people", "nightlife"],
    budget: "comfortable",
    skipTip:
      "Skip the fancy rooftop dinner in Condesa. The street stands are better, cheaper, and the people-watching is unbeatable.",
    photos: [
      { src: unsplash("photo-1698854632975-7e7d37ecac69"), alt: "A plated taco with avocado and pickled onion on a dark table" },
      { src: unsplash("photo-1698864467978-14ca6a647c8c"), alt: "A busy Mexico City street with market stalls and trees" },
      { src: unsplash("photo-1614909778217-6869c4035d85"), alt: "A vintage blue car parked on a Mexico City street" },
    ],
    author: { name: "Diego Herrera", handle: "@diego.eats", initials: "DH", colors: ["#F4A261", "#D1495B"] },
    tripType: "Friends trip",
    dateLabel: "1 week ago",
    likes: 1105,
  },
  {
    id: "tbilisi-balconies",
    destinationId: "tbilisi",
    title: "Balconies, cable cars and river light",
    opinion:
      "Tbilisi is beautiful in a lived-in way: carved balconies over courtyards, laundry lines across old streets, the river catching the last gold. Ride the cable car up at dusk, then wander back down. Every corner is a photo.",
    mood: "awe",
    tags: ["views", "culture", "adventure"],
    budget: "shoestring",
    skipTip:
      "Skip the pricey cable car round trip. Walk down through the old town instead — it's all downhill and full of hidden courtyards.",
    photos: [
      { src: unsplash("photo-1603698873304-b052340d9719"), alt: "Old Tbilisi houses glowing beside a still river at dusk" },
      { src: unsplash("photo-1784985363030-6035dc7b9891"), alt: "A narrow old-town alley with tangled overhead wires in Tbilisi" },
      { src: unsplash("photo-1784985363028-30d10462bc31"), alt: "An old building with ornate white wooden balconies and green trees" },
      { src: unsplash("photo-1784889760780-4a1aa7de9251"), alt: "A hilltop cathedral overlooking Tbilisi under soft clouds" },
    ],
    author: { name: "Luca Moretti", handle: "@luca.wanders", initials: "LM", colors: ["#5E8C61", "#2F4858"] },
    tripType: "Solo trip",
    dateLabel: "1 week ago",
    likes: 267,
  },
  {
    id: "kyoto-rain",
    destinationId: "kyoto",
    title: "Kyoto in the rain is the real Kyoto",
    opinion:
      "It poured on day two, so we stopped fighting the itinerary and ducked into a lantern-lit alley in Gion. Wet stone, warm sake, a six-seat counter. We chatted to the chef through a translation app. Nobody plans the best bits.",
    mood: "mellow",
    tags: ["culture", "nightlife", "food"],
    budget: "treat",
    skipTip:
      "Skip the queue for that famous ramen spot in Gion. Every alley noodle bar had a shorter line and a richer broth.",
    photos: [
      { src: unsplash("photo-1505069446780-4ef442b5207f"), alt: "A person in a kimono standing outside a traditional shopfront" },
      { src: unsplash("photo-1528360983277-13d401cdc186"), alt: "A narrow Japanese alley glowing with lanterns at night" },
      { src: unsplash("photo-1574060275764-4e3e046ff29c"), alt: "Warm paper lanterns painted with calligraphy hanging overhead" },
    ],
    author: { name: "Sofia Reyes", handle: "@sofiasees", initials: "SR", colors: ["#E9C46A", "#E76F51"] },
    tripType: "Couple trip",
    dateLabel: "2 weeks ago",
    likes: 738,
  },
  {
    id: "mexico-coyoacan",
    destinationId: "mexico-city",
    title: "Coyoacán colors and a Sunday market",
    opinion:
      "Sunday in Coyoacán is the city at its warmest: musicians, marigolds, families sharing mole. I wandered map-free and landed at a long table with four locals who adopted me for lunch. Bring cash, an appetite, no schedule.",
    mood: "smitten",
    tags: ["culture", "food", "people"],
    budget: "shoestring",
    skipTip:
      "Skip the Frida Kahlo museum walk-up line. Book the first slot online, or just enjoy the blue house from the street — the neighborhood is the real exhibit.",
    photos: [
      { src: unsplash("photo-1765591894519-49d7c51d37e5"), alt: "People walking down a cobblestone street toward a domed church" },
      { src: unsplash("photo-1775264049146-084e182f1bbd"), alt: "A lively Mexico City plaza with a yellow church tower" },
      { src: unsplash("photo-1676081986290-ac79c2968c3f"), alt: "A table covered with plates of Mexican food to share" },
    ],
    author: { name: "Lena Fischer", handle: "@lena.lately", initials: "LF", colors: ["#7B9E89", "#355070"] },
    tripType: "Solo trip",
    dateLabel: "2 weeks ago",
    likes: 412,
  },
  {
    id: "lisbon-pastries",
    destinationId: "lisbon",
    title: "Three days, zero plans, all pastries",
    opinion:
      "We ate our body weight in pastel de nata and regret nothing. The best came from a tiny Alfama bakery: warm, blistered, cinnamon on top. Nights start late — dinner at ten, music until two. Always say yes to the second tart.",
    mood: "joyful",
    tags: ["food", "people", "nightlife"],
    budget: "comfortable",
    skipTip:
      "Skip the famous brunch queue in Chiado. Walk two streets uphill for the same food at half the price with no wait.",
    photos: [
      { src: unsplash("photo-1505819244306-ef53954f9648"), alt: "Colorful tiled facades with balconies on a Lisbon street" },
      { src: unsplash("photo-1562250883-5b8fa0be26ab"), alt: "A woman waiting beside a yellow tram on a Lisbon street" },
      { src: unsplash("photo-1771835101104-654333861d53"), alt: "A hand-painted sign reading Pastel de Nata 1.00 euro" },
    ],
    author: { name: "Theo Martins", handle: "@theo.eats", initials: "TM", colors: ["#F28482", "#BC4749"] },
    tripType: "Couple trip",
    dateLabel: "3 weeks ago",
    likes: 655,
  },
  {
    id: "marrakech-medina",
    destinationId: "marrakech",
    title: "Lost in the medina (worth it)",
    opinion:
      "You will get lost. Maps lie, donkeys appear from nowhere, and someone offers to 'guide' you for a price. Let it happen. My best hour was sitting in the spice square, watching the market move. Colors I didn't know existed.",
    mood: "joyful",
    tags: ["adventure", "people", "culture"],
    budget: "comfortable",
    skipTip:
      "Skip the camel-ride photo op on the edge of town. It's a ten-minute loop and the animals look tired — spend that money on a good tagine instead.",
    photos: [
      { src: unsplash("photo-1767396025166-1a135a68539f"), alt: "A narrow medina street lined with colorful shops and people" },
      { src: unsplash("photo-1570135460237-510ca82c6781"), alt: "Baskets and jars of spices in a Marrakech market" },
      { src: unsplash("photo-1722180862276-970599009d51"), alt: "Tall sacks of colorful spices lined up side by side" },
    ],
    author: { name: "Omar Haddad", handle: "@omar.out.of.office", initials: "OH", colors: ["#D4A373", "#7F5539"] },
    tripType: "Friends trip",
    dateLabel: "3 weeks ago",
    likes: 398,
  },
  {
    id: "kyoto-slow",
    destinationId: "kyoto",
    title: "Matcha, moss and a very slow morning",
    opinion:
      "Kinkaku-ji at opening is gold, literally and figuratively. Then I walked the back lanes to a tiny tea room for the best matcha of my life, whisked in front of me. Slow is the whole point of Kyoto. Leave room for nothing.",
    mood: "mellow",
    tags: ["food", "culture", "views"],
    budget: "treat",
    skipTip:
      "Skip the golden pavilion's gift shop and the tour groups. Arrive at 8:45am, walk the pond path backwards, and you'll be alone the whole way.",
    photos: [
      { src: unsplash("photo-1503640538573-148065ba4904"), alt: "The golden pavilion reflected in a pond surrounded by forest" },
      { src: unsplash("photo-1590212799463-4edf3611a768"), alt: "A traditional wooden temple beside a green garden pond" },
      { src: unsplash("photo-1752552750868-b0b57e545e35"), alt: "A bowl of matcha ice cream with a biscuit" },
    ],
    author: { name: "Amara Okafor", handle: "@amara.roams", initials: "AO", colors: ["#8E7DBE", "#4A3F8A"] },
    tripType: "Solo trip",
    dateLabel: "1 month ago",
    likes: 521,
  },
  {
    id: "lisbon-night",
    destinationId: "lisbon",
    title: "Lisbon after dark hits different",
    opinion:
      "The city cools down, tram bells echo off the tiles, and every doorway becomes a three-stool bar. We followed a guitar up an Alfama staircase to a singalong with thirty strangers. Nobody knew the words. Everyone sang anyway.",
    mood: "smitten",
    tags: ["nightlife", "people", "views"],
    budget: "comfortable",
    skipTip:
      "Skip the big nightclub on Pink Street. The tiny karaoke bar up the hill is where the actual fun is.",
    photos: [
      { src: unsplash("photo-1562250883-39d8b01616c8"), alt: "An old yellow tram on a narrow Lisbon street at dusk" },
      { src: unsplash("photo-1608208291890-dcaf52dc98e1"), alt: "Lisbon rooftops and the river glowing at sunset" },
      { src: unsplash("photo-1616862890964-fd20e9dd106d"), alt: "Terracotta rooftops and domes of Lisbon from above" },
    ],
    author: { name: "Priya Nair", handle: "@priya.on.planes", initials: "PN", colors: ["#F4978E", "#C9184A"] },
    tripType: "Friends trip",
    dateLabel: "1 month ago",
    likes: 289,
  },
];

/* ——— Two saved tales so the Saved tab feels alive on first open ——— */
export const SEED_SAVED_IDS: string[] = ["kyoto-rain", "mexico-coyoacan"];
