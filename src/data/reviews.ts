export interface Review {
  id: string;
  productId: string;
  author: string;
  city: string;
  date: string;
  rating: number;
  title: string;
  body: string;
  verified: boolean;
}

export const reviews: Review[] = [
  // Atlas Seat Cover Set (id: "1")
  {
    id: "r1",
    productId: "1",
    author: "Karim M.",
    city: "Casablanca",
    date: "2026-06-14",
    rating: 5,
    title: "Actually stretches over the headrests properly",
    body: "I've bought universal seat covers before that bunched up around the headrest — these pulled tight and sat flat on the first try. Airbag seams lined up with no fiddling. Two kids and a dog later, still holding shape.",
    verified: true,
  },
  {
    id: "r2",
    productId: "1",
    author: "Youssef R.",
    city: "Marrakech",
    date: "2026-05-02",
    rating: 5,
    title: "Neoprene feels like it'll actually last",
    body: "Ordered on WhatsApp, arrived in two days exactly as described. Thicker than I expected for the price, and the non-slip backing means the covers don't creep forward when you get in and out.",
    verified: true,
  },
  // Voyage Roof Rack (id: "7")
  {
    id: "r3",
    productId: "7",
    author: "Nadia H.",
    city: "Rabat",
    date: "2026-06-01",
    rating: 5,
    title: "No drilling, no rattle at highway speed",
    body: "Mounted this on the raised rails myself in about 20 minutes. Was worried about wind noise at 120km/h but the crossbars are dead quiet. Loaded a rooftop box for a trip to Ifrane and it didn't budge once.",
    verified: true,
  },
  {
    id: "r4",
    productId: "7",
    author: "Mehdi O.",
    city: "Fès",
    date: "2026-04-18",
    rating: 4,
    title: "Solid build, just re-torque after the first drive",
    body: "The aluminum finish looks a lot more premium than the price suggests. Only note is the instructions mention re-checking the clamps after the first 100km, which I'd have missed if I hadn't read the care section on the product page.",
    verified: true,
  },
  // Basalt Bumper Guard (id: "9")
  {
    id: "r5",
    productId: "9",
    author: "Amina K.",
    city: "Agadir",
    date: "2026-06-20",
    rating: 5,
    title: "Finally stopped worrying about loading cargo",
    body: "I load and unload beach gear from the trunk constantly and the bumper edge was getting chewed up. This bolted on cleanly and the brushed finish actually looks intentional, not like an aftermarket bolt-on.",
    verified: true,
  },
  {
    id: "r6",
    productId: "9",
    author: "Hassan B.",
    city: "Tangier",
    date: "2026-05-11",
    rating: 5,
    title: "Doesn't look like a slab of chrome",
    body: "Was worried a bumper guard would look cheap or too flashy. This one is subtle — brushed steel with a rubber edge trim that blends into the car's lines instead of shouting about itself.",
    verified: true,
  },
  // Compass Vent Mount (id: "11")
  {
    id: "r7",
    productId: "11",
    author: "Rim A.",
    city: "Casablanca",
    date: "2026-06-09",
    rating: 5,
    title: "One-hand release actually works one-handed",
    body: "Most vent mounts I've tried need two hands to release the phone. This one you squeeze once and it drops right into your palm. Held my phone case and all through every pothole on the Casablanca ring road.",
    verified: true,
  },
  {
    id: "r8",
    productId: "11",
    author: "Salma T.",
    city: "Fès",
    date: "2026-05-25",
    rating: 5,
    title: "No suction cup to lose grip in the heat",
    body: "Had a suction-based mount that fell off the dash every summer once it got hot. This clips onto the vent fin and hasn't moved in three months, even parked in direct sun all day.",
    verified: true,
  },
  // Nightwatch Dash Cam (id: "14")
  {
    id: "r9",
    productId: "14",
    author: "Adam L.",
    city: "Casablanca",
    date: "2026-06-17",
    rating: 5,
    title: "Actually resolves plates at night",
    body: "Had a minor incident in a parking garage at night and the footage was clear enough to read the other car's plate — that's the whole reason I bought a dash cam and this one delivered. GPS overlay confirmed my speed too, useful for the insurance claim.",
    verified: true,
  },
  {
    id: "r10",
    productId: "14",
    author: "Ines B.",
    city: "Marrakech",
    date: "2026-04-30",
    rating: 4,
    title: "Set it up once, forget it exists",
    body: "Small enough to disappear behind the mirror like the listing promised. Loop recording just works — I format the card once a month and never think about storage filling up. Docked one star since the included suction mount is a bit stiff to adjust.",
    verified: true,
  },
  // Lustre Ceramic Wax (id: "16")
  {
    id: "r11",
    productId: "16",
    author: "Omar F.",
    city: "Casablanca",
    date: "2026-06-22",
    rating: 5,
    title: "Rain genuinely beads off now",
    body: "Applied this by hand on a Sunday afternoon and two months later, water still sheets off the hood instead of drying into spots. First ceramic product I've used that actually lived up to the months-not-weeks claim.",
    verified: true,
  },
  {
    id: "r12",
    productId: "16",
    author: "Laila M.",
    city: "Rabat",
    date: "2026-05-28",
    rating: 5,
    title: "No buffer needed, just patience",
    body: "Was skeptical about a hand-applied ceramic wax matching what a detailer does with a machine, but the finish came out even and glossy. Just make sure you're out of direct sun when you apply it, like the instructions say.",
    verified: true,
  },
  // Onyx Tire Shine (id: "19")
  {
    id: "r13",
    productId: "19",
    author: "Yassine K.",
    city: "Tangier",
    date: "2026-06-11",
    rating: 5,
    title: "Satin, not the greasy wet look",
    body: "Every tire dressing I've used before slings brown residue onto the paint and wheels after a few kilometers. This dries to a natural black and stays put — no sling, no dust magnet.",
    verified: true,
  },
  {
    id: "r14",
    productId: "19",
    author: "Zineb S.",
    city: "Agadir",
    date: "2026-05-19",
    rating: 4,
    title: "Good everyday tire care",
    body: "Does exactly what it says — clean, dry tires, wait ten minutes, done. Lasts about a week of daily driving before it needs reapplying, which is fair for the price.",
    verified: true,
  },
];

export function getProductReviews(productId: string): Review[] {
  return reviews.filter((r) => r.productId === productId);
}

export function getAvgRating(productId: string): number {
  const pr = getProductReviews(productId);
  if (pr.length === 0) return 0;
  return pr.reduce((sum, r) => sum + r.rating, 0) / pr.length;
}
