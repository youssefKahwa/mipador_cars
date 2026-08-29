export type ProductStatus = "available" | "out-of-stock" | "coming-soon";

// Cars don't have a gender dimension — the equivalent axis is whether a
// piece fits any vehicle or is tailored to specific makes. `makes` is
// display metadata only for launch (no per-model fitment matching yet);
// the one filterable dimension is the universal/tailored split.
export interface Fitment {
  universal: boolean;
  makes?: string[];
}

export interface ProductLocale {
  name?: string;
  tagline?: string;
  description?: string;
  materials?: string[];
  care?: string[];
  colors?: string[];
  leadTime?: string;
}

// The top-level category — drives routing, nav, and the sitemap. See
// src/config/categories.ts for the full taxonomy (subcategories per
// category, hero imagery, accent color).
export type CarCategory = "interior" | "exterior" | "tech" | "maintenance";

// Specs are polymorphic per product family — narrow on `kind` before
// reading a family-specific field, e.g. `product.specs.kind === "dash-cam"`.
// `warranty` is duplicated onto every branch (even consumables, where it
// reads as a quality guarantee) since nearly every UI surface that reads
// specs wants it unconditionally, without narrowing first.
export type ProductSpecs =
  | {
      kind: "seat-cover";
      material: string;
      rowCoverage: "Front only" | "Rear only" | "Full set";
      airbagCompatible: boolean;
      warranty: string;
    }
  | {
      kind: "floor-mat";
      material: "All-weather rubber" | "Carpet" | "3D molded rubber";
      rowCoverage: "Front only" | "Full set";
      trimmedToFit: boolean;
      warranty: string;
    }
  | {
      kind: "interior-accessory";
      material: string;
      dimensions?: string;
      scent?: string;
      warranty: string;
    }
  | {
      kind: "car-cover";
      material: string;
      sizeRange: string[];
      uvResistant: boolean;
      waterproof: boolean;
      warranty: string;
    }
  | {
      kind: "roof-rack";
      loadCapacityKg: number;
      mountType: "Raised rail" | "Flush rail" | "Track mount" | "Bare roof";
      material: string;
      lockable: boolean;
      warranty: string;
    }
  | {
      kind: "exterior-styling";
      material: string;
      installType: "Bolt-on" | "Adhesive" | "Plug-and-play";
      finish?: string;
      powerSource?: "12V plug" | "Hardwired" | "Battery";
      warranty: string;
    }
  | {
      kind: "phone-mount";
      mountType: "Vent" | "Dash" | "Windshield" | "CD slot";
      deviceCompatibility: string;
      wirelessCharging?: boolean;
      material: string;
      warranty: string;
    }
  | {
      kind: "navigation";
      screenSize: string;
      mapCoverage: string;
      liveTraffic: boolean;
      warranty: string;
    }
  | {
      kind: "dash-cam";
      resolution: string;
      fieldOfView: string;
      storage: string;
      nightVision: boolean;
      gpsBuiltIn: boolean;
      warranty: string;
    }
  | {
      kind: "audio";
      type: "Head unit" | "Speaker set" | "Subwoofer" | "Amplifier";
      power: string;
      connectivity?: string;
      warranty: string;
    }
  | {
      kind: "maintenance";
      type: "Cleaner" | "Polish" | "Wax" | "Tire Shine" | "Microfiber Kit";
      volume?: string;
      suitableFor: string[];
      warranty: string;
    };

export interface Product {
  id: string;
  name: string;
  slug: string;                    // for URL: /products/atlas-seat-cover-set
  tagline: string;                 // short emotional sentence
  description: string;             // longer brand-voice paragraph
  price: number;                   // in MAD
  status: ProductStatus;
  fitment: Fitment;
  category: CarCategory;           // top-level line: interior, exterior, tech, maintenance
  subcategory: string;             // fine-grained type within the line, e.g. "Seat Covers", "Dash Cams"
  collection: string;              // e.g. "Atlas Collection"
  materials: string[];
  specs: ProductSpecs;
  colors: string[];
  colorSwatches?: string[];        // hex codes, same order as `colors`
  sizes?: string[];                // size options where relevant (car covers, floor mats)
  care: string[];                  // care / usage instructions
  leadTime: string;                // e.g. "Ships within 24h" / "Sold out — join the waitlist"
  inStock: boolean;
  featured: boolean;
  images: string[];                // real photography slots — swap in anytime under /images/products
  tags: string[];                  // for filtering: ["bestseller", "new", "limited-edition"]
  stock: number;
  model?: string;                  // URL to .glb file for the 3D/AR viewer (optional)
  translations?: {
    fr?: ProductLocale;
    ar?: ProductLocale;
    ma?: ProductLocale;
  };
}

export const products: Product[] = [
  // ── Interior ────────────────────────────────────────────
  {
    id: "1",
    name: "Atlas Seat Cover Set",
    slug: "atlas-seat-cover-set",
    tagline: "Fits like it was made for your seats. Because it stretches until it is.",
    description:
      "Neoprene seat covers cut generously and finished with reinforced seams, so they pull tight over front and rear rows without gapping at the headrest or console. Airbag-compatible seams mean nothing needs to be disabled or rerouted at install. Built for the seats that carry a family every day, not a showroom floor once.",
    price: 1450,
    status: "available",
    fitment: { universal: true },
    category: "interior",
    subcategory: "Seat Covers",
    collection: "Atlas Collection",
    materials: ["4mm neoprene shell", "Reinforced double-stitched seams", "Non-slip backing"],
    specs: {
      kind: "seat-cover",
      material: "Neoprene",
      rowCoverage: "Full set",
      airbagCompatible: true,
      warranty: "2-year warranty",
    },
    colors: ["Charcoal", "Charcoal / Sand Stitch"],
    colorSwatches: ["#2B2E33", "#3A3D42"],
    care: [
      "Machine wash cold, hang to dry — do not tumble dry",
      "Spot-treat spills immediately with a damp cloth",
      "Re-tighten straps after the first week of use as the neoprene settles",
    ],
    leadTime: "Ships within 48h",
    inStock: true,
    featured: true,
    images: ["/images/products/atlas-seat-cover-set-main.webp", "/images/products/atlas-seat-cover-set-detail.webp"],
    tags: ["bestseller"],
    stock: 24,
    translations: {
      fr: {
        name: "Atlas Seat Cover Set",
        tagline: "S'ajuste comme sur mesure. Parce qu'il s'étire jusqu'à l'être.",
        description:
          "Des housses de siège en néoprène, taillées généreusement et finies par des coutures renforcées, qui se tendent sur les rangées avant et arrière sans jamais bâiller à l'appui-tête ou à la console. Les coutures compatibles airbag évitent tout désactivement ou déroutage à l'installation. Conçues pour les sièges qui transportent une famille chaque jour, pas pour un sol de showroom une seule fois.",
        materials: ["Coque néoprène 4mm", "Coutures doubles renforcées", "Dos antidérapant"],
        colors: ["Anthracite", "Anthracite / Surpiqûre sable"],
        care: [
          "Lavage en machine à froid, séchage à l'air — pas de sèche-linge",
          "Traitez les taches immédiatement avec un chiffon humide",
          "Resserrez les sangles après la première semaine, le temps que le néoprène se stabilise",
        ],
        leadTime: "Expédié sous 48h",
      },
      ar: {
        name: "أطلس، طقم أغطية مقاعد",
        tagline: "يلتصق كأنه صُنع لمقاعدك. لأنه يتمدد حتى يصير كذلك.",
        description:
          "أغطية مقاعد من النيوبرين مقصوصة بسخاء ومنتهية بخياطة مقواة، تشد على الصفين الأمامي والخلفي دون أن تترك فراغاً عند مسند الرأس أو الكونسول. الخياطة المتوافقة مع الوسادات الهوائية تعني عدم الحاجة لتعطيل أو إعادة توجيه أي شيء عند التركيب. صُنعت للمقاعد التي تحمل عائلة كل يوم، لا لأرضية معرض لمرة واحدة.",
        materials: ["هيكل نيوبرين 4مم", "خياطة مزدوجة مقواة", "ظهر مانع للانزلاق"],
        colors: ["رمادي غامق", "رمادي غامق / خياطة رملية"],
        care: [
          "اغسل بالغسالة بماء بارد وعلّق للتجفيف — تجنب المجفف الكهربائي",
          "عالج البقع فوراً بقطعة قماش رطبة",
          "أعد شد الأحزمة بعد الأسبوع الأول ريثما يستقر النيوبرين",
        ],
        leadTime: "يُشحن خلال 48 ساعة",
      },
      ma: {
        name: "أطلس، طقم أغطية مقاعد",
        tagline: "كيدخل بحال مصنوع للكراسي ديالك. حيت كيتمدد حتى يوليو كذلك.",
        description:
          "أغطية كراسي من النيوبرين مقصوصة بسخاء ومزوقة بخياطة مقواة، كتشد على الصف اللودامي واللوراني بلا ما تخلي فراغ عند مسند الراس ولا الكونسول. الخياطة المتوافقة مع الوسادات الهوائية كتعني بلي ماشي محتاج تعطل ولا تبدل شي حاجة فالتركيب. مصنوعة للكراسي اللي كتشيل عائلة كل نهار، ماشي أرضية معرض لمرة وحدة.",
        materials: ["هيكل نيوبرين 4مم", "خياطة مزدوجة مقواة", "ظهر مانع للزلق"],
        colors: ["رمادي غامق", "رمادي غامق / خياطة رملية"],
        care: [
          "غسيل بالماكينة بالما البارد وعلّق باش يجف — بلا مجفف",
          "عالج البقع دغيا بشمالة مبلولة",
          "رجع شد الأحزمة بعد سيمانة ديال الاستعمال باش يستقر النيوبرين",
        ],
        leadTime: "كيتشحن فظرف 48 ساعة",
      },
    },
  },
  {
    id: "2",
    name: "Overland Floor Mat Set",
    slug: "overland-floor-mat-set",
    tagline: "Winter mud, summer sand — it stays where you put it.",
    description:
      "3D-molded all-weather rubber mats with a raised lip deep enough to hold real runoff, not just splashes. Trimmed to the footwell rather than trimmed by you with scissors, they sit flush without sliding underfoot. This is the mat you forget about, which is exactly the job.",
    price: 650,
    status: "available",
    fitment: { universal: false, makes: ["Dacia", "Renault", "Peugeot", "Volkswagen", "Hyundai"] },
    category: "interior",
    subcategory: "Floor Mats",
    collection: "Atlas Collection",
    materials: ["TPE all-weather rubber", "Raised containment lip", "Anti-slip underside nibs"],
    specs: {
      kind: "floor-mat",
      material: "3D molded rubber",
      rowCoverage: "Full set",
      trimmedToFit: true,
      warranty: "3-year warranty",
    },
    colors: ["All-Black"],
    colorSwatches: ["#111318"],
    sizes: ["Front row", "Full set (front + rear)"],
    care: ["Rinse with a hose, no soap needed", "Let dry fully before reinstalling", "Wipe the anti-slip nibs clean of grit periodically"],
    leadTime: "Ships within 48h",
    inStock: true,
    featured: false,
    images: ["/images/products/overland-floor-mat-set-main.webp"],
    tags: ["bestseller"],
    stock: 30,
  },
  {
    id: "3",
    name: "Meridian Steering Wrap",
    slug: "meridian-steering-wrap",
    tagline: "The one part of the car your hands actually feel.",
    description:
      "Hand-laced genuine leather over a memory-foam core, sized to close the gap left by a factory wheel gone slick with age. No glue, no clips — just a lacing kit and twenty quiet minutes.",
    price: 280,
    status: "available",
    fitment: { universal: true },
    category: "interior",
    subcategory: "Steering Wheel Covers",
    collection: "Meridian Collection",
    materials: ["Genuine leather", "Memory-foam core", "Waxed lacing thread"],
    specs: {
      kind: "interior-accessory",
      material: "Genuine leather",
      dimensions: "Fits 37–39cm wheel diameter",
      warranty: "1-year warranty",
    },
    colors: ["Black", "Black / Tan Stitch"],
    colorSwatches: ["#1A1B1E", "#6B4A2E"],
    care: ["Wipe with a dry cloth after use", "Condition the leather every few months", "Avoid prolonged direct sun to prevent drying"],
    leadTime: "Ships within 24h",
    inStock: true,
    featured: false,
    images: ["/images/products/meridian-steering-wrap-main.webp"],
    tags: ["new"],
    stock: 40,
  },
  {
    id: "4",
    name: "Wanderer Console Organizer",
    slug: "wanderer-console-organizer",
    tagline: "Everything within reach. Nothing rolling underfoot.",
    description:
      "A structured PU-leather tray that sits between the front seats, holding what actually needs holding — phone, sunglasses, receipts — without swallowing it whole. Rigid sides keep their shape even loaded, and a non-slip base means it stays put through the turns.",
    price: 220,
    status: "available",
    fitment: { universal: true },
    category: "interior",
    subcategory: "Organizers",
    collection: "Wanderer Collection",
    materials: ["PU leather exterior", "Rigid internal frame", "Non-slip base"],
    specs: {
      kind: "interior-accessory",
      material: "PU leather",
      dimensions: "24 × 12 × 10 cm",
      warranty: "1-year warranty",
    },
    colors: ["Black", "Tan"],
    colorSwatches: ["#1A1B1E", "#B08D57"],
    care: ["Wipe clean with a damp cloth", "Avoid overloading beyond 2kg"],
    leadTime: "Ships within 24h",
    inStock: true,
    featured: false,
    images: ["/images/products/wanderer-console-organizer-main.webp"],
    tags: ["new"],
    stock: 26,
  },
  {
    id: "5",
    name: "Cedarwood Air Diffuser",
    slug: "cedarwood-air-diffuser",
    tagline: "Quiet scent. No dangling tree.",
    description:
      "A solid cedarwood vent clip that diffuses a natural, low oil scent instead of the usual synthetic blast. Refillable, so it's a permanent fixture rather than something you replace every month.",
    price: 150,
    status: "available",
    fitment: { universal: true },
    category: "interior",
    subcategory: "Air Fresheners",
    collection: "Wanderer Collection",
    materials: ["Solid cedarwood", "Natural essential oil refill"],
    specs: {
      kind: "interior-accessory",
      material: "Solid cedarwood",
      scent: "Cedar & Amber",
      warranty: "6-month quality guarantee",
    },
    colors: ["Natural Cedar"],
    colorSwatches: ["#B08D57"],
    care: ["Re-oil every 3–4 weeks or when scent fades", "Keep clipped to a vent for even diffusion"],
    leadTime: "Ships within 24h",
    inStock: true,
    featured: false,
    images: ["/images/products/cedarwood-air-diffuser-main.webp"],
    tags: ["new"],
    stock: 45,
  },

  // ── Exterior ────────────────────────────────────────────
  {
    id: "6",
    name: "Sahara Car Cover",
    slug: "sahara-car-cover",
    tagline: "Between drives, out of the sun.",
    description:
      "A breathable, UV-resistant cover that blocks sun and dust without trapping condensation underneath. Elasticated hem and a built-in strap keep it from lifting in wind — built for a car that sits outside more than it sits in a garage.",
    price: 890,
    status: "available",
    fitment: { universal: true },
    category: "exterior",
    subcategory: "Car Covers",
    collection: "Horizon Collection",
    materials: ["Breathable 3-layer polyester", "Elasticated hem", "Built-in wind strap"],
    specs: {
      kind: "car-cover",
      material: "3-layer breathable polyester",
      sizeRange: ["Sedan", "Hatchback", "SUV"],
      uvResistant: true,
      waterproof: true,
      warranty: "2-year warranty",
    },
    colors: ["Sand Grey"],
    colorSwatches: ["#8B8577"],
    sizes: ["Sedan", "Hatchback", "SUV"],
    care: ["Shake off dust before folding", "Machine wash cold occasionally, air dry fully before refitting"],
    leadTime: "Ships within 48h",
    inStock: true,
    featured: false,
    images: ["/images/products/sahara-car-cover-main.webp"],
    tags: ["new"],
    stock: 18,
  },
  {
    id: "7",
    name: "Voyage Roof Rack",
    slug: "voyage-roof-rack",
    tagline: "The trip starts with what you can carry.",
    description:
      "Aluminum crossbars that mount to raised or flush rails without drilling, rated to actually carry what you strap to them — a rooftop box, bikes, or a week's worth of gear. Locking end caps mean the bars stay put whether the car's parked at a trailhead or on the street overnight.",
    price: 2400,
    status: "available",
    fitment: { universal: false, makes: ["Toyota", "Volkswagen", "Peugeot"] },
    category: "exterior",
    subcategory: "Roof Racks",
    collection: "Voyage Collection",
    materials: ["Aircraft-grade aluminum", "Locking end caps", "Rubber rail gaskets"],
    specs: {
      kind: "roof-rack",
      loadCapacityKg: 75,
      mountType: "Raised rail",
      material: "Aluminum",
      lockable: true,
      warranty: "5-year warranty",
    },
    colors: ["Silver", "Black"],
    colorSwatches: ["#B6C2D1", "#1A1B1E"],
    care: ["Re-torque mounting clamps after the first 100km", "Wipe rail gaskets clean of grit before each long trip"],
    leadTime: "Ships within 3–5 days",
    inStock: true,
    featured: true,
    images: ["/images/products/voyage-roof-rack-main.webp", "/images/products/voyage-roof-rack-detail.webp"],
    tags: ["bestseller"],
    stock: 12,
    translations: {
      fr: {
        name: "Voyage Roof Rack",
        tagline: "Le voyage commence par ce que vous pouvez transporter.",
        description:
          "Des barres de toit en aluminium qui se fixent sur rails surélevés ou affleurants sans perçage, dimensionnées pour vraiment porter ce que vous y attachez — un coffre de toit, des vélos, ou une semaine de matériel. Des embouts verrouillables gardent les barres en place, que la voiture soit garée au départ d'un sentier ou dans la rue toute la nuit.",
        materials: ["Aluminium grade aéronautique", "Embouts verrouillables", "Joints de rail en caoutchouc"],
        colors: ["Argent", "Noir"],
        care: [
          "Resserrez les fixations après les premiers 100km",
          "Essuyez les joints de rail avant chaque long trajet",
        ],
        leadTime: "Expédié sous 3 à 5 jours",
      },
      ar: {
        name: "فوياج، حاملة سقف",
        tagline: "الرحلة تبدأ بما تقدر تحمله.",
        description:
          "قضبان سقف من الألمنيوم تُركّب على السكك المرتفعة أو المنخفضة دون أي حفر، مصممة لتحمل فعلياً ما تربطه عليها — صندوق سقف، دراجات، أو عتاد أسبوع كامل. أغطية أطراف قابلة للقفل تُبقي القضبان ثابتة، سواء كانت السيارة متوقفة عند بداية درب أو في الشارع طوال الليل.",
        materials: ["ألمنيوم بمعيار طيران", "أغطية أطراف قابلة للقفل", "حشوات سكك مطاطية"],
        colors: ["فضي", "أسود"],
        care: ["أعد شد المشابك بعد أول 100 كم", "امسح حشوات السكك من الأتربة قبل كل رحلة طويلة"],
        leadTime: "يُشحن خلال 3 إلى 5 أيام",
      },
      ma: {
        name: "فوياج، حاملة سقف",
        tagline: "الرحلة كتبدا بلي تقدر تشيل.",
        description:
          "قضبان سقف من الألمنيوم كتترکب على السكك المرتفعة ولا المنخفضة بلا ما تحفر، مصممة باش تشيل بصح اللي كتربط فوقها — صندوق سقف، بيسكليتات، ولا عتاد سيمانة كاملة. أغطية الأطراف اللي كتقفل كتخلي القضبان ثابتة، سواء السيارة واقفة فبداية طريق ولا فالزنقة الليل كامل.",
        materials: ["ألمنيوم بمعيار الطيران", "أغطية أطراف قابلة للقفل", "حشوات سكك مطاطية"],
        colors: ["فضي", "كحل"],
        care: ["رجع شد المشابك بعد أول 100 كلم", "مسح حشوات السكك من التراب قبل كل رحلة طويلة"],
        leadTime: "كيتشحن فظرف 3 إلى 5 أيام",
      },
    },
  },
  {
    id: "8",
    name: "Horizon Spoiler Kit",
    slug: "horizon-spoiler-kit",
    tagline: "A quieter statement than most.",
    description:
      "A paintable ABS spoiler with factory-matched mounting points — bolt-on, not adhesive, so it stays put through car washes and years of weather. Cut low enough to read as intentional rather than loud.",
    price: 1650,
    status: "available",
    fitment: { universal: true },
    category: "exterior",
    subcategory: "Spoilers",
    collection: "Horizon Collection",
    materials: ["Paintable ABS plastic", "Factory-matched mounting hardware"],
    specs: {
      kind: "exterior-styling",
      material: "ABS plastic",
      installType: "Bolt-on",
      finish: "Primed, ready to paint",
      warranty: "2-year warranty",
    },
    colors: ["Primer Grey (paintable)"],
    colorSwatches: ["#8B8B8B"],
    care: ["Paint with automotive-grade primer and clearcoat before install", "Wash by hand to preserve the finish"],
    leadTime: "Ships within 3–5 days",
    inStock: true,
    featured: false,
    images: ["/images/products/horizon-spoiler-kit-main.webp"],
    tags: ["new"],
    stock: 8,
  },
  {
    id: "9",
    name: "Basalt Bumper Guard",
    slug: "basalt-bumper-guard",
    tagline: "The scrape stops here.",
    description:
      "Brushed stainless steel that shields the rear bumper edge from the scuffs of loading cargo, without hiding the car's lines under a slab of chrome. Plug-and-play mounting means no drilling into the body.",
    price: 980,
    status: "available",
    fitment: { universal: true },
    category: "exterior",
    subcategory: "Bumper Guards",
    collection: "Horizon Collection",
    materials: ["Brushed stainless steel", "Rubber edge trim"],
    specs: {
      kind: "exterior-styling",
      material: "Stainless steel",
      installType: "Bolt-on",
      finish: "Brushed",
      warranty: "3-year warranty",
    },
    colors: ["Brushed Steel"],
    colorSwatches: ["#B6C2D1"],
    care: ["Wipe with a microfiber cloth to maintain the brushed finish", "Avoid abrasive cleaners"],
    leadTime: "Ships within 48h",
    inStock: true,
    featured: false,
    images: ["/images/products/basalt-bumper-guard-main.webp"],
    tags: ["new"],
    stock: 15,
  },
  {
    id: "10",
    name: "Drift LED Accent Kit",
    slug: "drift-led-accent-kit",
    tagline: "Light that knows when to stay subtle.",
    description:
      "A plug-and-play LED underglow and interior accent kit with a dimmer, not just an on/off switch — because most nights call for a glow, not a spotlight. Sealed connectors keep it weatherproof underneath the car.",
    price: 540,
    status: "available",
    fitment: { universal: true },
    category: "exterior",
    subcategory: "LED Lighting",
    collection: "Meridian Collection",
    materials: ["Sealed LED strips", "Weatherproof wiring harness", "Dimmer control module"],
    specs: {
      kind: "exterior-styling",
      material: "Sealed LED / silicone housing",
      installType: "Plug-and-play",
      powerSource: "12V plug",
      warranty: "1-year warranty",
    },
    colors: ["Electric Teal", "Racing Red", "Amber"],
    colorSwatches: ["#00B3A4", "#E63946", "#D98A2B"],
    care: ["Disconnect before car washes with underbody jets", "Check connector seals annually"],
    leadTime: "Ships within 24h",
    inStock: true,
    featured: false,
    images: ["/images/products/drift-led-accent-kit-main.webp"],
    tags: ["new"],
    stock: 20,
  },

  // ── Tech ────────────────────────────────────────────────
  {
    id: "11",
    name: "Compass Vent Mount",
    slug: "compass-vent-mount",
    tagline: "One click. Then forget it's there.",
    description:
      "A one-hand-release vent mount machined from aluminum alloy, holding phones securely over speed bumps without ever pinching the screen edge. No suction cups to lose their grip in the heat.",
    price: 190,
    status: "available",
    fitment: { universal: true },
    category: "tech",
    subcategory: "Phone Mounts",
    collection: "Meridian Collection",
    materials: ["Aluminum alloy", "Silicone grip pads"],
    specs: {
      kind: "phone-mount",
      mountType: "Vent",
      deviceCompatibility: "4.7–6.9 inch phones",
      material: "Aluminum alloy",
      warranty: "1-year warranty",
    },
    colors: ["Gunmetal", "Black"],
    colorSwatches: ["#4A4E58", "#1A1B1E"],
    care: ["Wipe the grip pads clean of dust periodically for best hold"],
    leadTime: "Ships within 24h",
    inStock: true,
    featured: false,
    images: ["/images/products/compass-vent-mount-main.webp"],
    tags: ["bestseller"],
    stock: 50,
  },
  {
    id: "12",
    name: "Current Wireless Charge Mount",
    slug: "current-wireless-charge-mount",
    tagline: "Plug in once. Charge every time after.",
    description:
      "A dash mount with 15W wireless charging built in — set the phone down and it charges, no cable to plug in each trip. Auto-clamping arms close around the phone the moment it lands.",
    price: 390,
    status: "available",
    fitment: { universal: true },
    category: "tech",
    subcategory: "Phone Mounts",
    collection: "Meridian Collection",
    materials: ["ABS housing", "Auto-clamping arms", "15W charging coil"],
    specs: {
      kind: "phone-mount",
      mountType: "Dash",
      deviceCompatibility: "Qi-enabled phones, 4.7–6.9 inch",
      wirelessCharging: true,
      material: "ABS plastic",
      warranty: "1-year warranty",
    },
    colors: ["Black"],
    colorSwatches: ["#1A1B1E"],
    care: ["Remove phone case metal plates that can interfere with charging", "Wipe the dash pad clean before each mount"],
    leadTime: "Ships within 24h",
    inStock: true,
    featured: false,
    images: ["/images/products/current-wireless-charge-mount-main.webp"],
    tags: ["new"],
    stock: 28,
  },
  {
    id: "13",
    name: "Wayfinder GPS Unit",
    slug: "wayfinder-gps-unit",
    tagline: "Knows the way, even off the grid.",
    description:
      "A dedicated 5-inch GPS unit with offline maps of Morocco and Europe preloaded, so a dead signal in the mountains doesn't mean a dead route. Live traffic when connected, turn-by-turn when not.",
    price: 1200,
    status: "available",
    fitment: { universal: true },
    category: "tech",
    subcategory: "GPS & Navigation",
    collection: "Voyage Collection",
    materials: ["5-inch touchscreen display", "Windshield suction mount"],
    specs: {
      kind: "navigation",
      screenSize: "5 inch",
      mapCoverage: "Morocco & Europe, offline",
      liveTraffic: true,
      warranty: "2-year warranty",
    },
    colors: ["Black"],
    colorSwatches: ["#1A1B1E"],
    care: ["Update maps quarterly via USB", "Keep out of direct sun when parked to protect the screen"],
    leadTime: "Ships within 3–5 days",
    inStock: true,
    featured: false,
    images: ["/images/products/wayfinder-gps-unit-main.webp"],
    tags: ["new"],
    stock: 14,
  },
  {
    id: "14",
    name: "Nightwatch Dash Cam",
    slug: "nightwatch-dash-cam",
    tagline: "The one witness that never blinks.",
    description:
      "2K front recording with a night-vision sensor that actually resolves plate numbers after dark, built-in GPS for speed and location logging, and loop recording that never needs babysitting. Small enough to disappear behind the mirror.",
    price: 1350,
    status: "available",
    fitment: { universal: true },
    category: "tech",
    subcategory: "Dash Cams",
    collection: "Meridian Collection",
    materials: ["Compact housing", "Wide-angle lens", "microSD loop recording"],
    specs: {
      kind: "dash-cam",
      resolution: "2K (2560×1440)",
      fieldOfView: "150°",
      storage: "Up to 256GB microSD",
      nightVision: true,
      gpsBuiltIn: true,
      warranty: "2-year warranty",
    },
    colors: ["Black"],
    colorSwatches: ["#1A1B1E"],
    care: ["Format the microSD card monthly to keep loop recording reliable", "Clean the lens with a microfiber cloth"],
    leadTime: "Ships within 48h",
    inStock: true,
    featured: true,
    images: ["/images/products/nightwatch-dash-cam-main.webp", "/images/products/nightwatch-dash-cam-detail.webp"],
    tags: ["bestseller", "new"],
    stock: 22,
    translations: {
      fr: {
        name: "Nightwatch Dash Cam",
        tagline: "Le seul témoin qui ne cligne jamais des yeux.",
        description:
          "Enregistrement avant en 2K avec un capteur de vision nocturne qui distingue vraiment les plaques dans le noir, GPS intégré pour l'historique de vitesse et de position, et un enregistrement en boucle qui ne demande aucune surveillance. Assez compacte pour disparaître derrière le rétroviseur.",
        materials: ["Boîtier compact", "Objectif grand angle", "Enregistrement en boucle microSD"],
        colors: ["Noir"],
        care: [
          "Formatez la carte microSD chaque mois pour un enregistrement en boucle fiable",
          "Nettoyez l'objectif avec un chiffon microfibre",
        ],
        leadTime: "Expédiée sous 48h",
      },
      ar: {
        name: "نايت واتش، كاميرا لوحة القيادة",
        tagline: "الشاهد الوحيد اللي ما كيغمضش.",
        description:
          "تسجيل أمامي بدقة 2K مع مستشعر رؤية ليلية يميّز أرقام اللوحات فعلياً في الظلام، ونظام GPS مدمج لتسجيل السرعة والموقع، وتسجيل حلقي لا يحتاج أي متابعة. حجمها صغير بما يكفي لتختفي خلف المرآة.",
        materials: ["هيكل مدمج", "عدسة زاوية واسعة", "تسجيل حلقي على بطاقة microSD"],
        colors: ["أسود"],
        care: ["نسّق بطاقة microSD شهرياً لضمان تسجيل حلقي موثوق", "نظّف العدسة بقماش مايكروفايبر"],
        leadTime: "تُشحن خلال 48 ساعة",
      },
      ma: {
        name: "نايت واتش، كاميرا لوحة القيادة",
        tagline: "الشاهد الوحيد اللي عمرو ما كيغمض.",
        description:
          "تسجيل قدامي بدقة 2K مع حساس رؤية ليلية كيميز أرقام اللوحات بصح فالظلام، وGPS مدمج باش يسجل السرعة والموقع، وتسجيل حلقي ما محتاجش تتبع. صغيرة بزاف باش تختفي مورا المرايا.",
        materials: ["هيكل مدمج", "عدسة زاوية واسعة", "تسجيل حلقي فبطاقة microSD"],
        colors: ["كحل"],
        care: ["نسّق بطاقة microSD كل شهر باش يبقى التسجيل الحلقي موثوق", "نظف العدسة بشمالة مايكروفايبر"],
        leadTime: "كتشحن فظرف 48 ساعة",
      },
    },
  },
  {
    id: "15",
    name: "Resonance Speaker Set",
    slug: "resonance-speaker-set",
    tagline: "Finally, the mids you were missing.",
    description:
      "A 6.5-inch component speaker upgrade that replaces the factory paper cones with real fiberglass drivers — the difference shows up most on the mids and vocals factory speakers usually flatten. Direct-fit for most door panels, no adapter rings needed.",
    price: 1590,
    status: "available",
    fitment: { universal: true },
    category: "tech",
    subcategory: "Audio",
    collection: "Meridian Collection",
    materials: ["Fiberglass composite cones", "Silk dome tweeters", "Crossover network"],
    specs: {
      kind: "audio",
      type: "Speaker set",
      power: "90W RMS per pair",
      connectivity: "Direct OEM wiring harness",
      warranty: "2-year warranty",
    },
    colors: ["Black"],
    colorSwatches: ["#1A1B1E"],
    care: ["Avoid running at full volume for extended periods to preserve the voice coils"],
    leadTime: "Ships within 3–5 days",
    inStock: true,
    featured: false,
    images: ["/images/products/resonance-speaker-set-main.webp"],
    tags: ["new"],
    stock: 10,
  },

  // ── Maintenance ─────────────────────────────────────────
  {
    id: "16",
    name: "Lustre Ceramic Wax",
    slug: "lustre-ceramic-wax",
    tagline: "One coat, and rain stops sticking around.",
    description:
      "A ceramic-infused wax that goes on by hand and cures into a hydrophobic layer lasting months, not weeks — water beads and rolls straight off instead of drying into spots. No buffer required, just patience.",
    price: 420,
    status: "available",
    fitment: { universal: true },
    category: "maintenance",
    subcategory: "Polish & Wax",
    collection: "Atlas Collection",
    materials: ["SiO2 ceramic formula"],
    specs: {
      kind: "maintenance",
      type: "Wax",
      volume: "500ml",
      suitableFor: ["Exterior paint", "Clear coat"],
      warranty: "12-month quality guarantee",
    },
    colors: ["—"],
    care: ["Apply to a clean, cool surface out of direct sun", "Buff with a microfiber towel within 10 minutes"],
    leadTime: "Ships within 24h",
    inStock: true,
    featured: true,
    images: ["/images/products/lustre-ceramic-wax-main.webp"],
    tags: ["bestseller"],
    stock: 35,
    translations: {
      fr: {
        name: "Lustre Ceramic Wax",
        tagline: "Une couche, et la pluie arrête de s'accrocher.",
        description:
          "Une cire infusée de céramique qui s'applique à la main et durcit en une couche hydrofuge tenant des mois, pas des semaines — l'eau perle et roule directement au lieu de sécher en traces. Aucune polisseuse nécessaire, juste de la patience.",
        materials: ["Formule céramique SiO2"],
        colors: ["—"],
        care: [
          "Appliquez sur une surface propre et fraîche, à l'abri du soleil direct",
          "Lustrez avec un chiffon microfibre dans les 10 minutes",
        ],
        leadTime: "Expédiée sous 24h",
      },
      ar: {
        name: "لوستر، شمع سيراميك",
        tagline: "طبقة وحدة، والشتا كيوقف يلزق.",
        description:
          "شمع مدعم بالسيراميك يُطبّق باليد ويتصلّب في طبقة طاردة للماء تدوم أشهراً لا أسابيع — الماء يتجمع ويتدحرج مباشرة بدل أن يجف على شكل بقع. لا حاجة لآلة تلميع، فقط الصبر.",
        materials: ["تركيبة سيراميك SiO2"],
        colors: ["—"],
        care: ["ضعه على سطح نظيف وبارد بعيداً عن الشمس المباشرة", "لمّع بقماش مايكروفايبر خلال 10 دقائق"],
        leadTime: "يُشحن خلال 24 ساعة",
      },
      ma: {
        name: "لوستر، شمع سيراميك",
        tagline: "طبقة وحدة، والشتا كيوقف يلزق.",
        description:
          "شمع فيه سيراميك، كيتحط باليد وكيتصلب فطبقة طاردة للما كتدوم أشهر ماشي سيمانات — الما كيتجمع وكيتزحلق مباشرة بدل ما يجف على شكل بقع. ما محتاجش آلة تلميع، غير الصبر.",
        materials: ["تركيبة سيراميك SiO2"],
        colors: ["—"],
        care: ["حطو فوق سطح نظيف وبارد بعيد على الشمس", "لمّع بشمالة مايكروفايبر فظرف 10 دقايق"],
        leadTime: "كيتشحن فظرف 24 ساعة",
      },
    },
  },
  {
    id: "17",
    name: "Clarity Glass Cleaner",
    slug: "clarity-glass-cleaner",
    tagline: "Streak-free, even under low sun.",
    description:
      "An ammonia-free glass cleaner formulated to cut road film without the streaking that shows up the moment low afternoon sun hits the windshield. Safe on tinted windows too.",
    price: 120,
    status: "available",
    fitment: { universal: true },
    category: "maintenance",
    subcategory: "Cleaning",
    collection: "Atlas Collection",
    materials: ["Ammonia-free formula"],
    specs: {
      kind: "maintenance",
      type: "Cleaner",
      volume: "500ml",
      suitableFor: ["Glass", "Tinted windows", "Mirrors"],
      warranty: "12-month quality guarantee",
    },
    colors: ["—"],
    care: ["Spray onto the cloth, not directly onto tinted windows", "Buff with a lint-free towel"],
    leadTime: "Ships within 24h",
    inStock: true,
    featured: false,
    images: ["/images/products/clarity-glass-cleaner-main.webp"],
    tags: ["new"],
    stock: 40,
  },
  {
    id: "18",
    name: "Renew Leather Care Kit",
    slug: "renew-leather-care-kit",
    tagline: "The seats age slower than the car around them.",
    description:
      "A two-step cleaner and conditioner that lifts grime out of leather grain first, then feeds it back the oils daily sun bakes out — the pairing that keeps seats supple instead of cracking at the bolster.",
    price: 340,
    status: "available",
    fitment: { universal: true },
    category: "maintenance",
    subcategory: "Cleaning",
    collection: "Atlas Collection",
    materials: ["pH-balanced cleaner", "Conditioning oil blend"],
    specs: {
      kind: "maintenance",
      type: "Cleaner",
      volume: "2 × 250ml",
      suitableFor: ["Leather seats", "Leather steering wheels", "Leather trim"],
      warranty: "12-month quality guarantee",
    },
    colors: ["—"],
    care: ["Test on a hidden patch first", "Condition every 2–3 months, more often in hot climates"],
    leadTime: "Ships within 24h",
    inStock: true,
    featured: false,
    images: ["/images/products/renew-leather-care-kit-main.webp"],
    tags: ["new"],
    stock: 18,
  },
  {
    id: "19",
    name: "Onyx Tire Shine",
    slug: "onyx-tire-shine",
    tagline: "Deep black, without the sling.",
    description:
      "A silicone-free tire dressing that dries to a natural satin black instead of the wet, greasy shine that flings onto paint and wheels at speed. Won't attract dust the way silicone-based dressings do.",
    price: 150,
    status: "available",
    fitment: { universal: true },
    category: "maintenance",
    subcategory: "Tire Care",
    collection: "Atlas Collection",
    materials: ["Silicone-free formula"],
    specs: {
      kind: "maintenance",
      type: "Tire Shine",
      volume: "400ml",
      suitableFor: ["Tires", "Rubber trim"],
      warranty: "12-month quality guarantee",
    },
    colors: ["—"],
    care: ["Apply to clean, dry tires", "Let cure for 10 minutes before driving"],
    leadTime: "Ships within 24h",
    inStock: true,
    featured: false,
    images: ["/images/products/onyx-tire-shine-main.webp"],
    tags: ["new"],
    stock: 32,
  },
  {
    id: "20",
    name: "Detail Microfiber Kit",
    slug: "detail-microfiber-kit",
    tagline: "The right towel for the right job.",
    description:
      "Six microfiber towels sorted by weave and job — plush for paint, waffle-weave for glass, short-pile for interior — so nothing gets scratched by using the wrong one out of habit.",
    price: 180,
    status: "available",
    fitment: { universal: true },
    category: "maintenance",
    subcategory: "Detailing Kits",
    collection: "Atlas Collection",
    materials: ["Plush 400gsm microfiber ×2", "Waffle-weave microfiber ×2", "Short-pile microfiber ×2"],
    specs: {
      kind: "maintenance",
      type: "Microfiber Kit",
      suitableFor: ["Paint", "Glass", "Interior"],
      warranty: "12-month quality guarantee",
    },
    colors: ["Grey / Black / Blue"],
    colorSwatches: ["#8B8B8B"],
    care: ["Wash separately from other fabrics", "Skip fabric softener — it clogs the fibers"],
    leadTime: "Ships within 24h",
    inStock: true,
    featured: false,
    images: ["/images/products/detail-microfiber-kit-main.webp"],
    tags: ["bestseller"],
    stock: 38,
  },
];
