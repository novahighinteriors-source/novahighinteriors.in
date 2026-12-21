export const SITE_URL = "https://www.novahighinteriors.in";

export const DEFAULT_HERO_IMAGE =
  "/images/Crockery Unit Design/3-1727265631-BpoM0.jpg";
export const PHILOSOPHY_BANNER_IMAGE =
  "/images/Crockery Unit Design/16-1721132304-LPB9j.jpg";

const RETIRED_AI_IMAGE_MAP = {
  "/images/hero-living.jpg": DEFAULT_HERO_IMAGE,
  "/images/philosophy-staircase.jpg": PHILOSOPHY_BANNER_IMAGE,
  "/images/project-serenity.jpg": "/images/Bed Back Wall/0026.jpg",
  "/images/project-ivory-villa.jpg": "/images/main gate  security gate/be1243b9003aa5e22a05ae53b224854f.jpg",
  "/images/project-penthouse.jpg": "/images/Balcony Design/bl19-1721374901-yKveZ.jpg",
  "/images/project-heritage.jpg": "/images/Bed Back Wall/04245a656bb1ee0b1efaed89a77ad1d8.jpg",
  "/images/project-office.jpg": "/images/sofa set design/0022.jpg",
  "/images/project-apartment.jpg": "/images/Kitchen/5.jpg",
  "/images/showcase-bedroom.jpg": "/images/Bed Back Wall/242e162879177efb58120ba75c705a96.jpg",
  "/images/showcase-bath.jpg": "/images/dressing table/1dfc58d0e7434db230ba792eea45a46a.jpg",
  "/images/showcase-furniture.jpg": "/images/sofa set design/0029.jpg",
};

export function resolveSafeImage(src, fallback = DEFAULT_HERO_IMAGE) {
  if (!src) return fallback;
  return RETIRED_AI_IMAGE_MAP[src] || src;
}

export const STUDIO_INFO = {
  name: "Nova High Interiors",
  shortName: "NOVAHIGH",
  tagline: "Luxury Interior Architecture & Turnkey Design Studio in Noida",
  email: "novahighinteriors@gmail.com",
  phone: "+91 87509 34641",
  whatsappNumber: "918750934641",
  city: "Noida",
  state: "Uttar Pradesh",
  country: "IN",
  postalCode: "201301",
  address: "B-04, H-136, Sector 63, Noida, Uttar Pradesh – 201301, India.",
  serviceAreaLabel: "Noida · Greater Noida · Delhi NCR",
  hours: "Monday — Saturday · 10:00 AM – 7:00 PM",
  instagram: "https://instagram.com",
  pinterest: "https://pinterest.com",
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Gallery", href: "/gallery" },
  { label: "Services", href: "/services" },
  { label: "Locations", href: "/locations" },
  { label: "Journal", href: "/journal" },
  { label: "Contact", href: "/contact" },
];

export const DESIGN_CATEGORIES = [
  {
    id: "balcony-design",
    name: "Balcony Design",
    subtitle: "Outdoor Lounges, Planters & Weatherproof Seating",
    images: [
      "/images/Balcony Design/bl19-1721374901-yKveZ.jpg",
      "/images/Balcony Design/bl8-1708501181-U8wJc.jpg",
      "/images/Balcony Design/bl-24-1727351986-t38gV.jpg",
      "/images/Balcony Design/bl12-1721374909-xLcbQ.jpg",
      "/images/Balcony Design/002-1702884379-1f89z.jpg",
      "/images/Balcony Design/2-1705483031-Bc2Tu.jpg",
      "/images/Balcony Design/bl-o2-1730959976-EoQyf.jpg",
      "/images/Balcony Design/bl15-1721374906-92RtR.jpg",
    ],
  },
  {
    id: "bed-back-wall",
    name: "Bed Back Wall",
    subtitle: "Upholstered Headboards, Fluted Panelling & Cove Lighting",
    images: [
      "/images/Bed Back Wall/242e162879177efb58120ba75c705a96.jpg",
      "/images/Bed Back Wall/0019.jpg",
      "/images/Bed Back Wall/0026.jpg",
      "/images/Bed Back Wall/61e6b823f321452c971d076f6f984287.jpg",
      "/images/Bed Back Wall/0101.jpg",
      "/images/Bed Back Wall/0090.jpg",
    ],
  },
  {
    id: "crockery-unit-design",
    name: "Crockery Unit Design",
    subtitle: "Fluted Glass Display, LED Vitrine & Dining Sideboards",
    images: [
      "/images/Crockery Unit Design/3-1727265631-BpoM0.jpg",
      "/images/Crockery Unit Design/16-1721132304-LPB9j.jpg",
      "/images/Crockery Unit Design/18-1721132300-nGrtP.jpg",
      "/images/Crockery Unit Design/27-1721132287-4O947.jpg",
      "/images/Crockery Unit Design/12-1721132310-LUdm3.jpg",
      "/images/Crockery Unit Design/23-1721132295-GUdNk.jpg",
    ],
  },
  {
    id: "dining-table-design",
    name: "Dining Table Design",
    subtitle: "Marble-Top Dining Ensembles & Sculptural Seating",
    images: [
      "/images/dining table design/f2ba4d2b72ca2139e71e4956ccb0490d.jpg",
      "/images/dining table design/d7d876573c6bad23ecfc6ee0a9db08a5.jpg",
      "/images/dining table design/d596f9da8059cebbd62e58cb20c33dc8.jpg",
      "/images/dining table design/a5b4f368952c86d4b6bc47c8cae2bf50.jpg",
      "/images/dining table design/30b1f339e84d742d3a7bdb56fe8615ef.jpg",
      "/images/dining table design/07269a59d48858b6c71276ea5c9ba073.jpg",
    ],
  },
  {
    id: "door-design",
    name: "Door Design",
    subtitle: "Architectural Veneer Entrances, CNC Carvings & Brass Hardware",
    images: [
      "/images/Door Design/dd-9-1734006945-WQkJX.jpg",
      "/images/Door Design/7-1727265200-9ydF4.jpg",
      "/images/Door Design/dd-6-1732524742-st4d3.jpg",
      "/images/Door Design/dd-7-1732524679-uxEoQ.jpg",
      "/images/Door Design/dd-1-1730284229-rKzXD (1).jpg",
      "/images/Door Design/b2-dresser-1-1-1730978580-HAPjP.jpg",
    ],
  },
  {
    id: "dressing-table",
    name: "Dressing Table",
    subtitle: "Backlit Vanity Mirrors, Drawer Organizers & Suite Corners",
    images: [
      "/images/dressing table/1dfc58d0e7434db230ba792eea45a46a.jpg",
      "/images/dressing table/779c5b886fdafa651f894c7e14d9ed5f.jpg",
      "/images/dressing table/6c684df85325f4391b30f47da03dab2a.jpg",
      "/images/dressing table/0fd41493727c07a4918fba9655248538.jpg",
      "/images/dressing table/0c0ed40ac6f786a21c8ba697bf660848.jpg",
      "/images/dressing table/46d6edfc79c3680f04c221520daa42bf.jpg",
    ],
  },
  {
    id: "false-ceiling",
    name: "False Ceiling",
    subtitle: "Layered POP Profiles, Recessed Coves & Chandelier Anchors",
    images: [
      "/images/False Celling/d39ca998d998b7b6e096e620e848ef04.jpg",
      "/images/False Celling/442e86a79f07b0a963adad37d5eee3fa.jpg",
    ],
  },
  {
    id: "kitchen",
    name: "Kitchen",
    subtitle: "Modular Island Kitchens, Quartz Counters & Tall Pantry Units",
    images: [
      "/images/Kitchen/5.jpg",
      "/images/Kitchen/4.jpg",
      "/images/Kitchen/1.jpg",
      "/images/Kitchen/2ccd2dc7531e4fbeb4cd147f98cb837a.jpg",
    ],
  },
  {
    id: "main-gate-security-gate",
    name: "Main Gate & Security Gate",
    subtitle: "CNC Laser-Cut Metalwork, Timber Louvers & Villa Entrances",
    images: [
      "/images/main gate  security gate/be1243b9003aa5e22a05ae53b224854f.jpg",
      "/images/main gate  security gate/44c7ae2483db7a80b8036dbfd37c8abc.jpg",
      "/images/main gate  security gate/09661f02b3c22640a8ca10bb12796610.jpg",
      "/images/main gate  security gate/93031203f536e2c504976234996daf03.jpg",
    ],
  },
  {
    id: "sofa-set-design",
    name: "Sofa Set Design",
    subtitle: "Bespoke L-Shape Loungers, Velvet Sectionals & Living Rooms",
    images: [
      "/images/sofa set design/18eaa04c3a11878c349b2be4e30d5388.jpg",
      "/images/sofa set design/0022.jpg",
      "/images/sofa set design/0029.jpg",
      "/images/sofa set design/0011.jpg",
      "/images/sofa set design/0032.jpg",
    ],
  },
  {
    id: "wardrobe-closet-design",
    name: "Wardrobe & Closet Design",
    subtitle: "Walk-In Closets, Fluted Glass Shutters & Floor-to-Ceiling Millwork",
    images: [
      "/images/wardrobe closet design/7b0871efe5a33def77c1eb17ccdc8539.jpg",
      "/images/wardrobe closet design/6fd94a62cf933d122e7941253deb829f.jpg",
      "/images/wardrobe closet design/54adf9c940fa6353e5388f12b1d71baa.jpg",
      "/images/wardrobe closet design/3a48242dde7308e58841104cb8c22968.jpg",
      "/images/wardrobe closet design/9c3141a0fbd0ead4fa03cd5d773ddf05.jpg",
      "/images/wardrobe closet design/21a03752779d91bb1d9200b21497df33.jpg",
    ],
  },
];

export const PROJECTS = [
  {
    slug: "the-serenity-residence",
    title: "The Serenity Residence",
    location: "Sector 44, Noida",
    category: "Residential",
    year: "2025",
    area: "6,400 sq. ft.",
    orientation: "landscape",
    image: "/images/Bed Back Wall/0026.jpg",
    summary:
      "A tranquil Sector 44, Noida family residence featuring fluted timber wall paneling, arched backlit bed back walls, and smoked-glass wardrobes.",
    introduction:
      "Conceived as a calm sanctuary amidst the mature avenues of Sector 44, Noida, The Serenity Residence balances spatial clarity with tactile warmth across private bedroom suites, cove ceilings, and sunlit dining areas.",
    concept:
      "Vertical timber fluting, arched backlit botanical murals, smoked-glass sliding wardrobes, and soft upholstered headboards unify each room in quiet restraint.",
    materials: [
      { name: "Honed Jura Limestone", finish: "Matte tumbled edge", swatch: "#DDD6CA" },
      { name: "Fluted European Oak", finish: "Natural oil rub", swatch: "#5C4938" },
      { name: "Smoked Tinted Glass", finish: "Bronzed aluminum frames", swatch: "#3E3A35" },
      { name: "Olive Velvet & Linen", finish: "Tailored headboard upholstery", swatch: "#68704E" },
    ],
    challenges:
      "Integrating floor-to-ceiling wardrobe storage, concealed AC ducts within recessed POP false ceilings, and layered warm cove lighting across bedroom walls.",
    gallery: [
      "/images/Bed Back Wall/0026.jpg",
      "/images/Bed Back Wall/242e162879177efb58120ba75c705a96.jpg",
      "/images/Crockery Unit Design/18-1721132300-nGrtP.jpg",
    ],
  },
  {
    slug: "the-ivory-villa",
    title: "The Ivory Villa",
    location: "Sector 150, Noida Expressway",
    category: "Villas",
    year: "2025",
    area: "11,200 sq. ft.",
    orientation: "portrait",
    image: "/images/main gate  security gate/be1243b9003aa5e22a05ae53b224854f.jpg",
    summary:
      "A modern Sector 150 Noida villa distinguished by an architectural CNC steel main gate, backlit stone piers, and shaded garden balconies.",
    introduction:
      "Designed as an indoor-outdoor estate along the green belt of Sector 150, Noida Expressway, The Ivory Villa begins with a sculptural matte-black CNC laser-cut entrance gate and stone pillar lighting opening onto landscaped terraces.",
    concept:
      "Clean geometric villa elevations, grand double-door marble foyers, and lush covered balcony lounges create a cohesive arrival from street threshold to private living pavilion.",
    materials: [
      { name: "Roman Vein-Cut Travertine", finish: "Open-pore honed", swatch: "#DFD7C8" },
      { name: "Laser-Cut Powder-Coated Steel", finish: "Matte charcoal CNC filigree", swatch: "#2C2B29" },
      { name: "Natural Ashlar Slate", finish: "Textured boundary masonry", swatch: "#6C6A65" },
      { name: "Western Red Cedar", finish: "Brushed outdoor soffit", swatch: "#8C6B4F" },
    ],
    challenges:
      "Fabricating weather-resistant CNC entrance gates, backlit pier sconces, and outdoor balcony woodwork engineered for NCR summer heat and monsoon exposure.",
    gallery: [
      "/images/main gate  security gate/be1243b9003aa5e22a05ae53b224854f.jpg",
      "/images/main gate  security gate/44c7ae2483db7a80b8036dbfd37c8abc.jpg",
      "/images/Balcony Design/bl-24-1727351986-t38gV.jpg",
    ],
  },
  {
    slug: "the-modern-penthouse",
    title: "The Modern Penthouse",
    location: "Sector 128, Jaypee Wishtown, Noida",
    category: "Apartments",
    year: "2024",
    area: "5,800 sq. ft.",
    orientation: "landscape",
    image: "/images/Balcony Design/bl19-1721374901-yKveZ.jpg",
    summary:
      "A panoramic Sector 128 sky penthouse anchored by a warm teak-slatted terrace balcony, spacious sectional lounge, and cove-lit master suites.",
    introduction:
      "Occupying the upper elevation of a skyline tower in Sector 128, Noida, The Modern Penthouse opens its primary living space onto a timber-decked balcony screened with vertical teak slats and lush greenery.",
    concept:
      "Expansive sliding glass separates an inviting beige U-shape living lounge from the outdoor deck, while bedrooms inside echo the warm linear timber language.",
    materials: [
      { name: "Thermo-Treated Teak Decking", finish: "Outdoor oiled grain", swatch: "#8A6240" },
      { name: "Calacatta Viola Marble", finish: "Honed bookmatched slab", swatch: "#C8B8B2" },
      { name: "Cream Linen Chenille", finish: "Deep sectional upholstery", swatch: "#E5DDD0" },
      { name: "Matte Anodized Aluminum", finish: "Slim-profile sliding glazing", swatch: "#2A2B2D" },
    ],
    challenges:
      "Designing wind-sheltered vertical timber balcony louvers, outdoor drainage decking, and cohesive daylight flow into deep high-rise living and lounge zones.",
    gallery: [
      "/images/Balcony Design/bl19-1721374901-yKveZ.jpg",
      "/images/sofa set design/18eaa04c3a11878c349b2be4e30d5388.jpg",
      "/images/Bed Back Wall/0019.jpg",
    ],
  },
  {
    slug: "the-heritage-residence",
    title: "The Heritage Residence",
    location: "Sector 15A, Noida",
    category: "Residential",
    year: "2024",
    area: "8,500 sq. ft.",
    orientation: "portrait",
    image: "/images/Bed Back Wall/04245a656bb1ee0b1efaed89a77ad1d8.jpg",
    summary:
      "A classical Sector 15A formal residence distinguished by sculpted wall moldings, framed botanical panels, marble dining, and carved timber doors.",
    introduction:
      "Set within Noida's premier residential enclave in Sector 15A, The Heritage Residence pairs timeless French-inspired wall boiserie, carved wooden armchairs, and brass-inlaid tray ceilings with contemporary craftsmanship.",
    concept:
      "Framed classical paneling anchors the formal parlor, flowing naturally into a brass-trimmed veined marble dining room and carved teak entrance doorway.",
    materials: [
      { name: "Carved Wall Boiserie", finish: "Dead-flat chalk lacquer", swatch: "#F0ECE4" },
      { name: "Vein-Cut Statuario & Onyx", finish: "Brass-trimmed dining top", swatch: "#DDD5C8" },
      { name: "Burma Teak & CNC Brass", finish: "Hand-finished main portal", swatch: "#6A4E37" },
      { name: "Deep Navy Velvet", finish: "Tufted dining upholstery", swatch: "#24344D" },
    ],
    challenges:
      "Executing seamless site-applied wall moldings, recessed ceiling cove frames, and custom brass-inlaid joinery with gallery-level miter precision.",
    gallery: [
      "/images/Bed Back Wall/04245a656bb1ee0b1efaed89a77ad1d8.jpg",
      "/images/dining table design/f2ba4d2b72ca2139e71e4956ccb0490d.jpg",
      "/images/Door Design/dd-9-1734006945-WQkJX.jpg",
    ],
  },
  {
    slug: "the-contemporary-office",
    title: "The Executive Salon",
    location: "Sector 62, Noida",
    category: "Commercial",
    year: "2025",
    area: "9,400 sq. ft.",
    orientation: "landscape",
    image: "/images/sofa set design/0022.jpg",
    summary:
      "An executive consultation office and VIP salon in Sector 62, Noida featuring walnut fluted wall paneling, sculpted lounge seating, and glass partitions.",
    introduction:
      "Designed for a private advisory firm in Sector 62, Noida, The Executive Salon replaces sterile corporate corridors with warm timber paneling, gallery canvas art, and sunlit architectural partitions.",
    concept:
      "Arrival centers on a wood-clad client hospitality salon with fluted velvet seating, transitioning through matte black steel and cast-glass double doors into private conference and dining spaces.",
    materials: [
      { name: "Fluted American Walnut", finish: "Acoustic wall cladding", swatch: "#6C4E34" },
      { name: "Black Steel & Textured Glass", finish: "Architectural double partitions", swatch: "#232325" },
      { name: "Ochre & Charcoal Velvet", finish: "Ribbed lounge upholstery", swatch: "#B87A2B" },
      { name: "Brushed Champagne Trim", finish: "Slim metal furniture bases", swatch: "#A18A6B" },
    ],
    challenges:
      "Balancing acoustic privacy between client lounge zones and private advisory suites using framed glass portals while keeping daylight unobstructed.",
    gallery: [
      "/images/sofa set design/0022.jpg",
      "/images/main gate  security gate/09661f02b3c22640a8ca10bb12796610.jpg",
      "/images/Crockery Unit Design/16-1721132304-LPB9j.jpg",
    ],
  },
  {
    slug: "the-luxury-apartment",
    title: "The Luxury Apartment",
    location: "Sector 50, Central Noida",
    category: "Apartments",
    year: "2024",
    area: "4,300 sq. ft.",
    orientation: "portrait",
    image: "/images/Kitchen/5.jpg",
    summary:
      "Turnkey apartment design in Sector 50, Noida showcasing a sleek modular taupe kitchen, fluted bronze-trim wardrobe, and backlit vanity corner.",
    introduction:
      "Conceived for a modern family in Central Noida's Sector 50, The Luxury Apartment pairs high-gloss taupe modular kitchen millwork and crisp quartz counters with fluted wardrobes and glowing circular vanity mirrors.",
    concept:
      "Clean profile-free cabinetry, black-framed casement windows, cove ceiling illumination, and tailored dressing corners bring hotel-level calm into daily routines.",
    materials: [
      { name: "Taupe Lacquered Acrylic", finish: "Gola profile cabinetry", swatch: "#8F8A82" },
      { name: "Nano-White Quartz", finish: "Seamless monolithic counter", swatch: "#F3F2EF" },
      { name: "Fluted MDF & Brushed Gold", finish: "Bespoke wardrobe shutter trim", swatch: "#7A6E63" },
      { name: "Backlit Circular Mirror", finish: "Warm LED vanity halo", swatch: "#EAE5DC" },
    ],
    challenges:
      "Maximizing tall utility storage, concealed chimney ducting, and master bedroom wardrobe-plus-dressing functionality within a Central Noida apartment footprint.",
    gallery: [
      "/images/Kitchen/5.jpg",
      "/images/wardrobe closet design/7b0871efe5a33def77c1eb17ccdc8539.jpg",
      "/images/dressing table/1dfc58d0e7434db230ba792eea45a46a.jpg",
    ],
  },
  {
    slug: "maison-solis-pavilion",
    title: "Maison Solis Pavilion",
    location: "Greater Noida",
    category: "Hospitality",
    year: "2025",
    area: "7,600 sq. ft.",
    orientation: "portrait",
    image: "/images/065-1716360348-RHEeF.jpg",
    summary:
      "An intimate garden hospitality pavilion and lounge in Greater Noida featuring chevron wood paneling, pergola decks, and marble garden dining.",
    introduction:
      "Created as an invitation-only hospitality retreat in Greater Noida, Maison Solis pairs herringbone timber balcony lounges, slatted ceiling pergolas, and black-steel framed garden dining rooms.",
    concept:
      "Lush biophilic greenery meets tactile velvet seating, stone chevron pavers, and full-height glass facades overlooking landscaped gardens.",
    materials: [
      { name: "Chevron Ash Decking", finish: "Weathered exterior tile", swatch: "#BDB8B0" },
      { name: "Nero Marquina Marble", finish: "Garden dining slab", swatch: "#252424" },
      { name: "Burgundy & Cream Velvet", finish: "Sculptural lounge seating", swatch: "#6A2B36" },
      { name: "Natural Oak Slats", finish: "Overhead pergola ceiling", swatch: "#B59C7A" },
    ],
    challenges:
      "Designing semi-outdoor hospitality pavilions that remain cool, shaded, and effortless to maintain across Greater Noida seasons.",
    gallery: [
      "/images/065-1716360348-RHEeF.jpg",
      "/images/Balcony Design/bl12-1721374909-xLcbQ.jpg",
      "/images/dining table design/d7d876573c6bad23ecfc6ee0a9db08a5.jpg",
    ],
  },
];

export const NOIDA_LOCATIONS = [
  {
    slug: "noida-sector-15a-sector-44",
    areaLabel: "Noida Prime Bungalows",
    sectors: "Sector 15A · Sector 14 · Sector 44 · Sector 30",
    headline: "Luxury Interior Designer in Sector 15A & Sector 44, Noida",
    shortDesc:
      "Bespoke plot residences, multi-generational kothis, and architectural rebuilds crafted for Noida's most established green neighborhoods.",
    heroImage: "/images/Bed Back Wall/04245a656bb1ee0b1efaed89a77ad1d8.jpg",
    seoTitle: "Luxury Interior Designer in Sector 15A & Sector 44, Noida",
    seoDescription:
      "Nova High Interiors designs bespoke independent bungalows, kothis, and turnkey luxury residences across Sector 15A, Sector 14, and Sector 44 in Noida.",
    intro:
      "Independent plot residences in Sector 15A, Sector 14, and Sector 44 require an architectural studio fluent in structural volume, natural cross-ventilation, Vastu-aligned planning, and quiet heirloom materiality.",
    localInsights: [
      "Full interior architecture and floor-plate re-imagining for 300 to 800 sq. yard Noida residential plots and multi-floor family kothis.",
      "Thermal-mass stone cladding, double-glazed acoustic facades, and landscaped courtyard integrations built for NCR's seasonal extremes.",
      "Dedicated on-site supervision across Noida Authority residential sectors with transparent BOQs and single-point turnkey execution.",
    ],
    propertyTypes: [
      "Independent Plot Residences & Kothis",
      "Multi-Generational Duplex Homes",
      "Heritage Structure Renovations",
      "Private Basement Lounges & Home Offices",
    ],
    faqs: [
      {
        q: "Do you handle turnkey renovation and new-build interiors in Sector 15A and Sector 44, Noida?",
        a: "Yes. We manage complete architectural space planning, civil modifications, MEP services, custom joinery, Italian marble work, and white-glove furniture installation across Sector 15A, Sector 14, Sector 30, and Sector 44.",
      },
      {
        q: "Can our residence follow Vastu principles while maintaining a minimalist luxury aesthetic?",
        a: "Absolutely. Our Noida planning team integrates directional zoning, kitchen placement, and entry proportions seamlessly into clean modern architecture without compromising restraint.",
      },
    ],
    featuredProjectSlugs: ["the-serenity-residence", "the-heritage-residence"],
  },
  {
    slug: "noida-expressway-sector-128-150",
    areaLabel: "Noida Expressway Corridor",
    sectors: "Sector 128 · Sector 137 · Sector 144 · Sector 150",
    headline: "Villa & Penthouse Interior Design in Sector 128 & Sector 150, Noida",
    shortDesc:
      "Golf-course-facing penthouses, sky villas, and low-density luxury residences along the Noida–Greater Noida Expressway.",
    heroImage: "/images/main gate  security gate/be1243b9003aa5e22a05ae53b224854f.jpg",
    seoTitle: "Luxury Villa & Penthouse Interiors in Sector 128 & Sector 150, Noida",
    seoDescription:
      "Bespoke penthouse and luxury villa interior design in Sector 128 (Jaypee Wishtown), Sector 144, and Sector 150 along the Noida Expressway.",
    intro:
      "From golf-facing residences in Sector 128 and Jaypee Wishtown to expansive low-density developments in Sector 150, Noida Expressway homes deserve calm, horizon-framing interiors that elevate generous ceiling heights and panoramic light.",
    localInsights: [
      "Tailored layouts for bare-shell and warm-shell luxury apartments, duplex penthouses, and golf-course villas across Sector 128–150.",
      "Custom outdoor deck, pergola, and terrace plunge-lounge styling designed to extend living rooms toward Noida Expressway vistas.",
      "High-rise logistics expertise including freight-lift slab sizing, acoustic floor underlays, and concealed smart home automation.",
    ],
    propertyTypes: [
      "Golf-Facing Penthouses (Sector 128)",
      "Low-Density Luxury Estates (Sector 150)",
      "Bare-Shell Tower Conversions",
      "Terrace Pavilions & Sky Lounges",
    ],
    faqs: [
      {
        q: "Do you specialize in bare-shell penthouse interiors in Sector 128 and Sector 150, Noida?",
        a: "Yes. Bare-shell and developer-shell handovers along the Noida Expressway are our core strength—allowing us to sculpt electrical, HVAC, lighting, stone flooring, and custom millwork from scratch.",
      },
      {
        q: "How long does a turnkey penthouse or villa project take on the Noida Expressway?",
        a: "Depending on scope and custom stone/furniture lead times, comprehensive design and turnkey execution typically span 5 to 9 months with milestone-tracked reporting.",
      },
    ],
    featuredProjectSlugs: ["the-ivory-villa", "the-modern-penthouse"],
  },
  {
    slug: "central-noida-sector-50-75-79",
    areaLabel: "Central Noida Enclaves",
    sectors: "Sector 50 · Sector 47 · Sector 75 · Sector 78 · Sector 79",
    headline: "Residential Interior Design in Sector 50, Sector 75 & Sector 79, Noida",
    shortDesc:
      "Tailored family apartments, signature builder floors, and warm minimalist residences across Central Noida.",
    heroImage: "/images/Kitchen/5.jpg",
    seoTitle: "Interior Designer in Sector 50, Sector 75 & Sector 79, Central Noida",
    seoDescription:
      "Turnkey residential interior design for luxury apartments and builder floors in Sector 50, Sector 47, Sector 75, and Sector 79, Noida.",
    intro:
      "Central Noida's residential hubs—spanning Sector 50, Sector 47, and the upscale developments of Sectors 75 through 79—center on modern family living where storage efficiency, warm natural textures, and calm acoustics transform everyday life.",
    localInsights: [
      "Intelligent space-replanning for 3BHK, 4BHK, and 5BHK residences—turning builder layouts into cohesive architectural homes.",
      "Monolithic stone kitchens, floor-to-ceiling rift-cut oak wardrobes, and circadian lighting systems built with zero visual clutter.",
      "Fast, non-disruptive society-compliant execution respecting Central Noida RWA guidelines and timelines.",
    ],
    propertyTypes: [
      "4BHK & 5BHK Luxury Apartments",
      "Builder Floor Residences (Sector 47 & 50)",
      "Turnkey Kitchen & Master Suite Upgrades",
      "Bespoke Furniture & Art Styling",
    ],
    faqs: [
      {
        q: "Do you coordinate with Central Noida residential societies for work permissions and schedules?",
        a: "Yes. Our project management team handles all RWA documentation, working-hour compliance, debris management, and acoustic protection during installation.",
      },
      {
        q: "What is included in a turnkey apartment package in Sector 50 or Sector 79, Noida?",
        a: "Everything from concept 3D studies, civil & false-ceiling work, modular and bespoke carpentry, Italian stone work, lighting, soft furnishings, and final styling.",
      },
    ],
    featuredProjectSlugs: ["the-luxury-apartment", "the-serenity-residence"],
  },
  {
    slug: "noida-sector-18-sector-62-commercial",
    areaLabel: "Noida Business Districts",
    sectors: "Sector 18 · Sector 16A Film City · Sector 62 · Sector 125",
    headline: "Commercial & Office Interior Designer in Sector 18, Sector 62 & Film City, Noida",
    shortDesc:
      "Executive headquarters, founder suites, private clinics, and luxury retail galleries across Noida's commercial hubs.",
    heroImage: "/images/main gate  security gate/09661f02b3c22640a8ca10bb12796610.jpg",
    seoTitle: "Commercial & Office Interior Designer in Sector 18 & Sector 62, Noida",
    seoDescription:
      "Architectural office interiors, executive headquarters, and flagship retail showrooms in Sector 18, Sector 62, Sector 125, and Film City, Noida.",
    intro:
      "Across Sector 62's corporate campuses, Sector 18's flagship retail avenues, and Sector 125–16A media and advisory hubs, businesses increasingly seek calm, hospitality-inspired workplaces over generic glass cubicles.",
    localInsights: [
      "Executive reception galleries, acoustically isolated boardrooms, and warm timber-and-stone leadership suites.",
      "Brand-aligned flagship showrooms, jewellery boutiques, aesthetic clinics, and architectural design offices.",
      "Integrated IT, AV, acoustic baffles, and HVAC linear diffuser engineering delivered on strict commercial handover schedules.",
    ],
    propertyTypes: [
      "Corporate Headquarters & Family Offices",
      "Luxury Retail & Flagship Showrooms (Sector 18)",
      "Media & Creative Studios (Film City / Sec 16A)",
      "Boutique Wellness & Private Clinics",
    ],
    faqs: [
      {
        q: "Can Nova High Interiors design and build commercial offices in Sector 62 or Sector 125, Noida?",
        a: "Yes. We provide complete design-and-build commercial interior architecture including MEP engineering, acoustic partitions, custom desks, and rapid turnkey delivery.",
      },
    ],
    featuredProjectSlugs: ["the-contemporary-office", "maison-solis-pavilion"],
  },
  {
    slug: "greater-noida-luxury-villas",
    areaLabel: "Greater Noida & Yamuna Corridor",
    sectors: "Greater Noida · Alpha & Omega Sectors · Jaypee Greens · Yamuna Expressway",
    headline: "Luxury Villa & Estate Interior Architecture in Greater Noida",
    shortDesc:
      "Expansive golf-estate villas, private farmhouses, and bespoke hospitality pavilions in Greater Noida.",
    heroImage: "/images/main gate  security gate/be1243b9003aa5e22a05ae53b224854f.jpg",
    seoTitle: "Luxury Villa & Farmhouse Interior Designer in Greater Noida",
    seoDescription:
      "Architectural interior design and turnkey execution for villas, Jaypee Greens residences, and farmhouses in Greater Noida.",
    intro:
      "With expansive plot sizes, wide green boulevards, and golf estates such as Jaypee Greens, Greater Noida offers rare architectural breathing room for custom villa gates, double-height salons, and tranquil indoor-outdoor living.",
    localInsights: [
      "Comprehensive interior architecture for multi-level villas, courtyard homes, and weekend retreats across Greater Noida.",
      "Sculptural stone finishes, bespoke outdoor lounges, home spas, and private screening rooms.",
      "Seamless coordination with local structural consultants and Noida-based artisan fabrication ateliers.",
    ],
    propertyTypes: [
      "Golf Estate Villas (Jaypee Greens)",
      "Courtyard Bungalows & Farmhouses",
      "Private Hospitality & Club Lounges",
      "Turnkey Architecture & Space Planning",
    ],
    faqs: [
      {
        q: "Do you undertake full architectural space planning and turnkey interiors in Greater Noida?",
        a: "Yes. Our Noida studio regularly serves Greater Noida estates, Jaypee Greens villas, and Yamuna Expressway residences with full turnkey project delivery.",
      },
    ],
    featuredProjectSlugs: ["maison-solis-pavilion", "the-ivory-villa"],
  },
  {
    slug: "delhi-ncr-south-delhi-gurgaon",
    areaLabel: "Extended Delhi NCR Reach",
    sectors: "South Delhi · Lutyens Zone · Golf Course Road, Gurgaon · Faridabad",
    headline: "Luxury Interior Architecture Across South Delhi & Gurgaon (NCR)",
    shortDesc:
      "From our Noida studio hub, we extend architectural and turnkey interior commissions to South Delhi and Gurgaon.",
    heroImage: "/images/1-1702279515-hONMA.jpg",
    seoTitle: "Luxury Interior Design Studio Serving Noida, South Delhi & Gurgaon (NCR)",
    seoDescription:
      "Nova High Interiors extends bespoke residential, penthouse, and commercial interior architecture from Noida across South Delhi and Gurgaon.",
    intro:
      "Anchored in Noida, our principal-led studio partners with clients across Delhi NCR—bringing disciplined spatial clarity and tactile natural materials to South Delhi townhouses, Golf Course Road penthouses, and NCR estates.",
    localInsights: [
      "Seamless studio-to-site proximity across DND Flyway and Noida Expressway corridors to South Delhi and Gurgaon.",
      "Curated international stone, lighting, and custom timber furniture procurement tailored for flagship NCR residences.",
    ],
    propertyTypes: [
      "South Delhi Builder Floors & Townhouses",
      "Golf Course Road Penthouses, Gurgaon",
      "Private Family Offices across NCR",
    ],
    faqs: [
      {
        q: "Does your Noida-based studio take commissions in South Delhi and Gurgaon?",
        a: "Yes. While our studio and primary portfolio are rooted in Noida and Greater Noida, we actively execute select residential and commercial commissions across South Delhi and Gurgaon.",
      },
    ],
    featuredProjectSlugs: ["the-heritage-residence", "the-modern-penthouse"],
  },
];

export const EXPERTISE_SERVICES = [
  {
    number: "01",
    title: "Residential Interiors",
    slug: "residential-interior-design",
    href: "/services/residential-interior-design",
    shortDesc:
      "Tailored private residences in Noida & NCR crafted around fluted oak paneling, warm cove lighting, and effortless everyday living.",
    image: "/images/Bed Back Wall/242e162879177efb58120ba75c705a96.jpg",
  },
  {
    number: "02",
    title: "Luxury Villa Design",
    slug: "luxury-villa-design",
    href: "/services/luxury-villa-design",
    shortDesc:
      "Expansive Noida Expressway and Greater Noida villa architecture seamlessly bridging CNC entrance gates with landscaped balconies.",
    image: "/images/main gate  security gate/be1243b9003aa5e22a05ae53b224854f.jpg",
  },
  {
    number: "03",
    title: "Commercial Interiors",
    slug: "commercial-interior-design",
    href: "/services/commercial-interior-design",
    shortDesc:
      "Gallery-grade executive headquarters, architectural black-steel glass partitions, and Sector 62 leadership lounges.",
    image: "/images/main gate  security gate/09661f02b3c22640a8ca10bb12796610.jpg",
  },
  {
    number: "04",
    title: "Architecture & Space Planning",
    slug: "architecture-space-planning",
    href: "/services/architecture-space-planning",
    shortDesc:
      "Structural spatial re-imagining, geometric false ceilings, linear cove lighting, and holistic interior architecture.",
    image: "/images/False Celling/d39ca998d998b7b6e096e620e848ef04.jpg",
  },
  {
    number: "05",
    title: "Turnkey Interior Solutions",
    slug: "turnkey-interior-solutions",
    href: "/services/turnkey-interior-solutions",
    shortDesc:
      "Single-point accountability across Noida & Delhi NCR—from modular kitchens and civil work to final styling.",
    image: "/images/Kitchen/5.jpg",
  },
  {
    number: "06",
    title: "Bespoke Furniture & Styling",
    slug: "bespoke-furniture-styling",
    href: "/services#bespoke-furniture",
    shortDesc:
      "Custom fluted wardrobes with brass inlay pulls, marble dining tables, and upholstered living room sofa suites.",
    image: "/images/wardrobe closet design/7b0871efe5a33def77c1eb17ccdc8539.jpg",
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery & Consultation",
    description:
      "Understanding your lifestyle, spatial aspirations, Noida site conditions, and project parameters.",
  },
  {
    step: "02",
    title: "Concept & Design Development",
    description:
      "Translating narrative into spatial zoning, architectural massing, mood direction, and volumetric studies.",
  },
  {
    step: "03",
    title: "Material & Finish Selection",
    description:
      "Curating tactile palettes of natural stone, warm timbers, architectural hardware, and bespoke textiles.",
  },
  {
    step: "04",
    title: "Technical Planning",
    description:
      "Comprehensive GFC architectural drawings, lighting layouts, MEP coordination, and custom millwork detailing.",
  },
  {
    step: "05",
    title: "Execution & Installation",
    description:
      "Disciplined on-site supervision across Noida & NCR, artisan coordination, and quality inspections.",
  },
  {
    step: "06",
    title: "Final Styling & Handover",
    description:
      "Art curation, custom furniture placement, scent and lighting calibration, and seamless white-glove handover.",
  },
];

export const SAMPLE_TESTIMONIALS = [
  {
    quote:
      "“Nova High Interiors approached our residence not as decoration, but as quiet architecture. Every material transitions with a calm precision that makes living here feel restorative.”",
    attribution: "Sample Client Perspective — Private Residence Commission (Noida)",
    projectRef: "The Serenity Residence (Placeholder Sample)",
  },
  {
    quote:
      "“From early spatial planning to the placement of the final detail, their turnkey discipline removed every ounce of friction while elevating every room beyond what we imagined.”",
    attribution: "Sample Client Perspective — Villa Commission (Noida Expressway)",
    projectRef: "The Ivory Villa (Placeholder Sample)",
  },
  {
    quote:
      "“Our executive headquarters now communicates who we are before a single word is spoken. Calm, tactile, and effortlessly composed.”",
    attribution: "Sample Client Perspective — Commercial Headquarters (Sector 62, Noida)",
    projectRef: "The Contemporary Office (Placeholder Sample)",
  },
];

export const SERVICE_PAGES = {
  "residential-interior-design": {
    eyebrow: "Expertise 01 · Noida & NCR Private Residences",
    title: "Residential Interior Design",
    italicSubtitle: "Environments composed for unhurried living.",
    heroImage: "/images/Bed Back Wall/242e162879177efb58120ba75c705a96.jpg",
    intro:
      "A private residence in Noida should feel deeply personal yet architecturally timeless. We design bespoke apartments, Sector 15A/44 plot residences, and family homes rooted in natural light, tactile materiality, and effortless circulation.",
    pillars: [
      {
        title: "Spatial Choreography",
        detail:
          "Re-proportioning rooms to honor sightlines, natural cross-ventilation, and intimate thresholds between public salons and private suites.",
      },
      {
        title: "Tactile Materiality",
        detail:
          "Sourcing honed limestone, vein-cut travertine, wide-plank European oak, and breathable lime-wash plasters that gain patina over decades.",
      },
      {
        title: "Custom Millwork & Lighting",
        detail:
          "Integrated wardrobe architecture, pocket-door kitchens, and warm layered circadian illumination tailored to art and daily rituals.",
      },
    ],
    deliverables: [
      "Full spatial planning and interior architectural reconfiguration",
      "Material, stone, timber, and hardware curation boards",
      "Bespoke kitchen, wardrobe, and millwork joinery drawings",
      "Furniture, lighting, textile, and art procurement",
    ],
    relatedSlugs: ["the-serenity-residence", "the-heritage-residence", "the-modern-penthouse"],
  },
  "commercial-interior-design": {
    eyebrow: "Expertise 02 · Noida Workplaces & Hospitality",
    title: "Commercial Interior Design",
    italicSubtitle: "Architectural poise for enduring brands.",
    heroImage: "/images/main gate  security gate/09661f02b3c22640a8ca10bb12796610.jpg",
    intro:
      "Across Sector 62, Sector 18, and Noida Expressway business districts, we craft executive headquarters, family offices, private galleries, and boutique hospitality destinations defined by quiet architectural authority.",
    pillars: [
      {
        title: "Brand-Aligned Architecture",
        detail:
          "Translating organizational culture and discretion into monolithic reception thresholds, refined boardrooms, and gallery lounges.",
      },
      {
        title: "Acoustic & Technical Precision",
        detail:
          "Concealing high-performance acoustic baffles, seamless AV integration, and architectural lighting within warm timber and stone envelopes.",
      },
      {
        title: "Hospitality-Grade Endurance",
        detail:
          "Specifying commercial-resilient natural stones, full-grain leathers, and patinated metals built for daily use without sacrificing warmth.",
      },
    ],
    deliverables: [
      "Workplace strategy, acoustic zoning, and executive floor planning",
      "Reception, boardroom, and private lounge interior architecture",
      "Custom reception desks, credenzas, and acoustic wall systems",
      "End-to-end site coordination and turnkey handover",
    ],
    relatedSlugs: ["the-contemporary-office", "maison-solis-pavilion"],
  },
  "luxury-villa-design": {
    eyebrow: "Expertise 03 · Noida Expressway & Greater Noida Villas",
    title: "Luxury Villa Design",
    italicSubtitle: "Architecture and landscape in quiet dialogue.",
    heroImage: "/images/main gate  security gate/be1243b9003aa5e22a05ae53b224854f.jpg",
    intro:
      "From Sector 150 and Sector 128 golf-facing residences to Greater Noida estates, our villa commissions celebrate generous volume, indoor-outdoor continuity, shaded balconies, and serene resort-caliber suites.",
    pillars: [
      {
        title: "Indoor-Outdoor Continuity",
        detail:
          "Aligning interior stone planes with covered verandas, courtyard water bodies, and sunlit terrace pavilions.",
      },
      {
        title: "Climate-Responsive Craft",
        detail:
          "Working with mineral plasters, deep overhangs, natural stone thermal mass, and sustainably harvested exterior-grade timbers suited to NCR.",
      },
      {
        title: "Sanctuary Suites & Wellness",
        detail:
          "Designing bespoke bed back walls, walk-in closets, custom main gates, and restful guest pavilions.",
      },
    ],
    deliverables: [
      "Master interior architecture across main and guest pavilions",
      "Outdoor lounge, balcony, and terrace spatial styling",
      "Custom entrance gates, carved doors, and courtyard plinths",
      "Comprehensive furniture, drapery, and art curation",
    ],
    relatedSlugs: ["the-ivory-villa", "maison-solis-pavilion", "the-serenity-residence"],
  },
  "architecture-space-planning": {
    eyebrow: "Expertise 04 · Volumetric Clarity",
    title: "Architecture & Space Planning",
    italicSubtitle: "Proportion is the true foundation of luxury.",
    heroImage: "/images/False Celling/d39ca998d998b7b6e096e620e848ef04.jpg",
    intro:
      "Before a single surface is chosen, architecture must work effortlessly. Our Noida space planning studio reimagines structural layouts, ceiling geometries, daylight penetration, and volumetric balance.",
    pillars: [
      {
        title: "Structural Optimization",
        detail:
          "Evaluating load-bearing spans, service cores, and ceiling heights to unlock expansive, harmonious room proportions.",
      },
      {
        title: "Daylight & Shadow Study",
        detail:
          "Mapping solar orientation across seasons to place living salons, apertures, and false ceilings where light enriches every surface.",
      },
      {
        title: "Technical MEP Integration",
        detail:
          "Coordinating structural, HVAC, acoustic, smart automation, and concealed linear slot diffusers in clean architectural documentation.",
      },
    ],
    deliverables: [
      "Feasibility studies and multi-option volumetric floor plans",
      "3D spatial massing and daylighting visualization",
      "Full GFC (Good for Construction) architectural drawing sets",
      "Consultant coordination across structural, lighting, and MEP teams",
    ],
    relatedSlugs: ["the-heritage-residence", "the-ivory-villa", "the-contemporary-office"],
  },
  "turnkey-interior-solutions": {
    eyebrow: "Expertise 05 · Design-to-Handover in Noida",
    title: "Turnkey Interior Solutions",
    italicSubtitle: "Single-point stewardship from first sketch to key.",
    heroImage: "/images/Kitchen/5.jpg",
    intro:
      "Exceptional design demands uncompromising execution. Our turnkey practice in Noida unites architectural design, transparent budgeting, artisan fabrication, site supervision, and white-glove styling under one roof.",
    pillars: [
      {
        title: "Transparent Cost & Schedule Control",
        detail:
          "Itemized BOQs, milestone-driven procurement schedules, and proactive vendor management across Noida & NCR with complete clarity.",
      },
      {
        title: "Artisan & Atelier Network",
        detail:
          "Direct collaboration with master stone masons, bespoke kitchen & wardrobe workshops, metalworkers, and furniture houses.",
      },
      {
        title: "White-Glove Handover",
        detail:
          "Rigorous snagging audits, lighting scene programming, linen pressing, and final art placement prior to move-in.",
      },
    ],
    deliverables: [
      "Integrated design, BOQ estimation, and timeline governance",
      "Full civil, MEP, joinery, and stone installation management",
      "International and bespoke domestic furniture procurement",
      "Final styling, art installation, and comprehensive handover dossier",
    ],
    relatedSlugs: ["the-luxury-apartment", "the-modern-penthouse", "the-contemporary-office"],
  },
};
