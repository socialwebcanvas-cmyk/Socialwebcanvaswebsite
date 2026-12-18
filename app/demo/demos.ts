// Themed photo groups — each demo's gallery shows only photos related to its
// kind of business. All photos live locally in public/projects/ (run
// download-photos.bat in the project root to fetch the demo photos).
export const relatedPhotos: Record<string, string[]> = {
  restaurant: ["restaurant", "restaurant-2", "restaurant-3", "restaurant-4"],
  jewellery: ["jewellery", "jewellery-2", "jewellery-3", "jewellery-4"],
  estate: ["estate", "estate-2", "estate-3", "estate-4"],
  burger: ["burger", "burger-2", "burger-3", "burger-4"],
  gym: ["gym", "gym-2", "gym-3", "gym-4"],
  rooms: ["rooms", "rooms-2", "rooms-3", "rooms-4"],
  fashion: ["fashion", "fashion-2", "fashion-3", "fashion-4"],
  grocery: ["grocery", "grocery-2", "grocery-3", "grocery-4"],
  salon: ["salon", "salon-2", "salon-3", "salon-4"],
  professional: ["professional", "professional-2", "professional-3", "professional-4"],
  portfolio: ["portfolio", "portfolio-2", "portfolio-3", "portfolio-4"],
  custom: ["custom", "custom-2", "custom-3", "custom-4"],
};

// Alt text for the extra demo photos in public/projects/.
export const photoAlts: Record<string, string> = {
  "restaurant-2": "Beautifully plated signature dish",
  "restaurant-3": "Latte art in a fresh coffee cup",
  "restaurant-4": "Elegant restaurant dining room set for guests",
  "jewellery-2": "Diamond ring in sparkling close-up",
  "jewellery-3": "Gold necklace worn with elegance",
  "jewellery-4": "Fine gold necklaces displayed in a boutique",
  "estate-2": "Beautiful family home with a sold sign in the garden",
  "estate-3": "Elegant home interior with warm finishes",
  "estate-4": "Bright modern living room interior",
  "burger-2": "Golden fries with dipping sauces",
  "burger-3": "Thick milkshake beside a burger meal",
  "burger-4": "Burger and fries combo ready to serve",
  "gym-2": "Modern gym floor with rows of treadmills",
  "gym-3": "Boxing training at the gym",
  "gym-4": "Weight training with a barbell",
  "rooms-2": "Hotel with pool and palm trees at sunset",
  "rooms-3": "Warm hotel lobby lounge",
  "rooms-4": "Spa-like hotel bathroom",
  "fashion-2": "Elegant heels and fashion accessories",
  "fashion-3": "Fashion model in a tailored coat",
  "fashion-4": "Runway look from a fashion collection",
  "grocery-2": "Colorful fresh produce aisle in a grocery store",
  "grocery-3": "Fresh vegetables ready for delivery",
  "grocery-4": "Market stall with fruits and vegetables",
  "salon-2": "Relaxing hair wash at a modern salon",
  "salon-3": "Stylist finishing a fresh haircut",
  "salon-4": "Fresh manicure and nail care",
  "professional-2": "Modern office building at dusk",
  "professional-3": "Growth charts and analytics on screen",
  "professional-4": "Professional handshake closing a deal",
  "portfolio-2": "Sketching ideas in a notebook",
  "portfolio-3": "Creative camera gear on a desk",
  "portfolio-4": "Friendly portrait for an about-me page",
  "custom-2": "Art supplies and paint tubes on a studio table",
  "custom-3": "Web design workspace with a design on screen",
  "custom-4": "Bright idea — a glowing lightbulb moment",
};

// Local photo path — every gallery photo lives in public/projects/.
export const photoSrc = (image: string) => `/projects/${image}.jpg`;

export type Demo = {
  slug: string;
  image: string;
  alt: string;
  title: string;
  brand: string;
  tagline: string;
  taglineAccent: string;
  intro: string;
  aboutTitle: string;
  about: string[];
  services: [string, string][];
};

export const demos: Demo[] = [
  {
    slug: "restaurant",
    image: "restaurant",
    alt: "Warm, welcoming neighborhood restaurant and bakery",
    title: "Restaurant & Bakery",
    brand: "The Corner Crumb",
    tagline: "Fresh bakes, warm mornings,",
    taglineAccent: "and a table with your name on it.",
    intro: "A welcoming home online for your food — menus that make people hungry, easy ordering, and everything a hungry regular needs to find you fast.",
    aboutTitle: "A neighbourhood table, online.",
    about: [
      "People decide where to eat long before they walk in — usually on their phone, usually in a hurry. Your website should greet them the way your doorway does: warm, clear, and smelling faintly of fresh bread.",
      "This demo shows how menus, daily specials, reservations, and your story come together in one appetizing place.",
    ],
    services: [
      ["Menus & daily specials", "Beautiful, updatable menus that make people hungry."],
      ["Online ordering", "One-tap takeaway and delivery straight to your counter."],
      ["Table reservations", "Let guests book a table without picking up the phone."],
      ["Events & catering", "Showcase party menus, trays, and celebration packages."],
    ],
  },
  {
    slug: "jewellery",
    image: "jewellery",
    alt: "Gold jewelry displayed against a soft neutral background",
    title: "Jewellery",
    brand: "Aurelia Fine Jewellery",
    tagline: "Pieces that celebrate your moments,",
    taglineAccent: "beautifully made to last.",
    intro: "An elegant storefront for signature pieces and new collections — photography-forward pages that let every piece glow, with a gentle path from browsing to buying.",
    aboutTitle: "Craft you can see from the first scroll.",
    about: [
      "Fine jewellery sells on trust and beauty. Your site should feel like your display case: quiet, considered, and arranged so every piece catches the light exactly right.",
      "This demo pairs refined product pages with the story of your craft — materials, makers, and the moments you help celebrate.",
    ],
    services: [
      ["Signature collections", "Curated pages that present each collection beautifully."],
      ["Custom design", "Invite one-of-a-kind commissions with a clear process."],
      ["Bridal & occasion", "A dedicated corner for life's biggest moments."],
      ["Care & repairs", "Services, pricing, and easy appointment booking."],
    ],
  },
  {
    slug: "estate",
    image: "estate",
    alt: "Welcoming modern home surrounded by greenery",
    title: "Real Estate",
    brand: "Hearth & Home Realty",
    tagline: "Find the address your",
    taglineAccent: "next chapter starts at.",
    intro: "Property listings that feel like open houses — big photos, honest details, neighbourhood context, and a clear next step for every serious buyer.",
    aboutTitle: "Every listing deserves a front porch.",
    about: [
      "Buyers fall in love online first. Your website should present each property like a home, not a spreadsheet — light-filled galleries, clear facts, and the neighbourhood flavour that maps can't show.",
      "This demo brings listings, agent profiles, and valuations into one trustworthy place.",
    ],
    services: [
      ["Property listings", "Galleries, specs, and status — always up to date."],
      ["Neighbourhood guides", "Schools, parks, and the feel of each area."],
      ["Agent profiles", "Real faces and direct lines, so trust starts early."],
      ["Home valuation", "A simple form that starts real conversations."],
    ],
  },
  {
    slug: "burger",
    image: "burger",
    alt: "Gourmet double cheeseburger ready to serve",
    title: "Burger Store",
    brand: "Big Stack Burgers",
    tagline: "Honest burgers, stacked high,",
    taglineAccent: "served fast.",
    intro: "A bold, appetite-first site for your burger joint — big food photography, combos worth craving, and ordering so easy it happens before the hunger fades.",
    aboutTitle: "Made for hungry thumbs.",
    about: [
      "Great burger shops win on flavour and speed. Your website should match: bold, fast, and impossible to scroll past without salivating a little.",
      "This demo combines a mouth-watering menu with one-tap ordering and a store locator.",
    ],
    services: [
      ["Full menu & combos", "Every burger, side, and shake — beautifully listed."],
      ["One-tap ordering", "From craving to checkout in under a minute."],
      ["Deals & specials", "Daily offers that keep regulars coming back."],
      ["Store locator", "Hours, directions, and contact at a glance."],
    ],
  },
  {
    slug: "gym",
    image: "gym",
    alt: "Modern gym with a full row of dumbbells",
    title: "Gym & Fitness",
    brand: "Iron Pulse Fitness",
    tagline: "Stronger every day,",
    taglineAccent: "one rep at a time.",
    intro: "An energetic home for your gym — class schedules, trainer profiles, and a membership sign-up so smooth that joining is easier than skipping.",
    aboutTitle: "Motivation, seven days a week.",
    about: [
      "People choose a gym on energy and convenience. Your site should pump both: schedules at a glance, trainers they'll trust, and a join button that never sleeps.",
      "This demo packages classes, coaches, and memberships into one high-energy site.",
    ],
    services: [
      ["Class schedule", "Timetables that update themselves, on every screen."],
      ["Trainer profiles", "Credentials, specialties, and real personalities."],
      ["Membership plans", "Clear pricing with instant online sign-up."],
      ["Progress tracking", "Member logins for plans, bookings, and wins."],
    ],
  },
  {
    slug: "rooms",
    image: "rooms",
    alt: "Bright, comfortable contemporary hotel room",
    title: "Hotels & Stays",
    brand: "Willow Stay Hotels",
    tagline: "Sleep well, wake up",
    taglineAccent: "inspired.",
    intro: "Elegant pages for your rooms and suites — the kind of photography and detail that turns browsing into booking, with rates and availability always clear.",
    aboutTitle: "The first night starts online.",
    about: [
      "Guests book the feeling before the room. Your website should let the light, linen, and little luxuries do the talking — then get out of the way of the book button.",
      "This demo shows rooms, amenities, and local experiences in one calming place.",
    ],
    services: [
      ["Rooms & suites", "Galleries and honest details for every room type."],
      ["Easy booking", "Availability and rates with a frictionless checkout."],
      ["Amenities", "Breakfast, spa, pool — everything guests ask about."],
      ["Local experiences", "Be the guide guests thank in their reviews."],
    ],
  },
  {
    slug: "fashion",
    image: "fashion",
    alt: "Fashion shopper exploring a stylish clothing collection",
    title: "Fashion & Apparel",
    brand: "Maison Thread",
    tagline: "Style that feels like you,",
    taglineAccent: "season after season.",
    intro: "A standout collection site for your label — new arrivals that land with a statement, lookbooks that tell a story, and shopping that just flows.",
    aboutTitle: "Your look, your storefront.",
    about: [
      "Fashion is feeling first. Your site should carry your brand's eye — typography, spacing, imagery — so every visit feels like walking into your best-stocked rack.",
      "This demo blends editorial lookbooks with a shopping experience that never trips.",
    ],
    services: [
      ["New arrivals", "Drops presented like magazine editorials."],
      ["Lookbooks & styling", "Outfit stories that sell the whole look."],
      ["Fit & easy returns", "Size guidance and policies that build confidence."],
      ["Member offers", "Early access and rewards for your loyalists."],
    ],
  },
  {
    slug: "grocery",
    image: "grocery",
    alt: "Colorful fresh produce at a neighborhood grocery",
    title: "Grocery Store",
    brand: "Daily Harvest Mart",
    tagline: "Fresh from the market,",
    taglineAccent: "straight to your doorstep.",
    intro: "A colourful, easy-aisle site for your store — fresh produce up front, weekly deals that pull people in, and delivery simple enough for the whole family.",
    aboutTitle: "The friendly local shop, online.",
    about: [
      "Grocery is habit and trust. Your website should feel like your best aisle: colourful, fresh, clearly priced, and quick to get through on a Tuesday evening.",
      "This demo covers browsing, deals, and dependable home delivery.",
    ],
    services: [
      ["Fresh produce", "Seasonal picks presented at their colourful best."],
      ["Weekly deals", "Offers that fill baskets and keep them coming."],
      ["Home delivery", "Slots, fees, and tracking — no surprises."],
      ["Family & bulk packs", "Bigger baskets made easy and worth it."],
    ],
  },
  {
    slug: "salon",
    image: "salon",
    alt: "Modern salon interior prepared for a client",
    title: "Salon & Spa",
    brand: "Bloom Salon & Spa",
    tagline: "Leave a little more you",
    taglineAccent: "than when you came in.",
    intro: "A beautiful showcase for your chairs and treatments — services with honest prices, stylists with real profiles, and booking that fits in a coffee break.",
    aboutTitle: "Your best work, on display.",
    about: [
      "A salon site should feel like your mirror light: flattering, warm, and honest. Services, prices, and people — all visible before anyone picks up the phone.",
      "This demo pairs your treatment menu with online booking that respects everyone's time.",
    ],
    services: [
      ["Services & prices", "Every treatment listed clearly and beautifully."],
      ["Online booking", "Chairs, times, and stylists — booked in seconds."],
      ["Stylist profiles", "Specialties and portfolios for your team."],
      ["Bridal & packages", "Occasion menus with easy consultations."],
    ],
  },
  {
    slug: "professional",
    image: "professional",
    alt: "Professional team collaborating at a business meeting",
    title: "Professional Services",
    brand: "Meridian Consulting",
    tagline: "Clear thinking for",
    taglineAccent: "growing businesses.",
    intro: "A polished, trustworthy home for your practice — the credibility of your work made visible, with clear paths from first question to first meeting.",
    aboutTitle: "Credibility you can click.",
    about: [
      "Clients hire expertise they can see. Your site should present your track record, your people, and your thinking with the same clarity you bring to their problems.",
      "This demo shows services, case studies, and credentials in one confident place.",
    ],
    services: [
      ["What we do", "Services framed around outcomes, not jargon."],
      ["Case studies", "Results told as stories clients recognise."],
      ["Team & credentials", "Qualifications and faces that build trust."],
      ["Client portal", "Documents and updates, neatly in one place."],
    ],
  },
  {
    slug: "portfolio",
    image: "portfolio",
    alt: "Creative website displayed on a desktop computer",
    title: "Personal Portfolio",
    brand: "Your Name Studio",
    tagline: "A home for the work",
    taglineAccent: "you're proud of.",
    intro: "A personal site that makes recruiters slow down — your projects, skills, and story presented so well that the interview feels like a formality.",
    aboutTitle: "Stand out before you speak.",
    about: [
      "Your portfolio is the first handshake. It should open fast, read clearly, and show your best work the way you'd present it in person — confident and considered.",
      "This demo gives students and professionals a memorable home for their craft.",
    ],
    services: [
      ["About me", "Your story told in your voice."],
      ["Projects & case studies", "Work with context, process, and results."],
      ["Skills & experience", "A timeline that scans in seconds."],
      ["Hire me", "Contact and résumé download — one tap away."],
    ],
  },
  {
    slug: "custom",
    image: "custom",
    alt: "Colorful paintbrushes for a creative design project",
    title: "Custom Build",
    brand: "Your Big Idea",
    tagline: "A website shaped around",
    taglineAccent: "whatever you're dreaming up.",
    intro: "Something different? This starting point shows how any idea — app, service, club, or cause — gets a beautiful, grow-able home built around it.",
    aboutTitle: "Every big idea deserves a canvas.",
    about: [
      "If your dream doesn't fit a template, it needs a builder who listens first. Custom pages start with your idea and shape everything — structure, style, and story — around it.",
      "This demo is a blank canvas with the scaffolding already standing.",
    ],
    services: [
      ["Discovery & planning", "We map your idea before a single pixel."],
      ["Design & prototyping", "See and shape it before it's built."],
      ["Build & launch", "Fast, mobile-first, and ready to grow."],
      ["Care & growth", "Support that continues after launch day."],
    ],
  },
];
