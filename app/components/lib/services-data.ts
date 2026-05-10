import {
  Sparkles, Shield, Droplets, Zap, Sun, Wind,
  Car, SprayCan, Gem, Wrench, Eye, Leaf,
  type LucideIcon,
} from "lucide-react";

export type ServiceDetail = {
  slug: string;
  title: string;
  tagline: string;
  icon: LucideIcon;
  description: string;
  price: string;
  duration: string;
  warranty?: string;
  includes: string[];
  ideal: string;
};

export const services: ServiceDetail[] = [
  {
    slug: "ceramic-coating",
    title: "Ceramic Coating",
    tagline: "Glass-hard protection that lasts years.",
    icon: Gem,
    description:
      "A nano-ceramic SiO₂ coating chemically bonds to your clear coat, creating a sacrificial 9H-hard layer that repels water, contaminants, UV, and chemical etching. The result is a deeper gloss, easier washes, and protection measured in years — not weeks.",
    price: "from $1,200",
    duration: "2 – 3 days",
    warranty: "up to 7 years",
    includes: [
      "Full decontamination wash & iron removal",
      "Clay bar & chemical decon",
      "Single-stage paint enhancement polish",
      "IPA panel wipe-down",
      "9H ceramic coating application",
      "Wheel face & glass coating",
      "24-hour climate-controlled cure",
    ],
    ideal: "Daily drivers and weekend cars wanting long-term gloss & protection.",
  },
  {
    slug: "paint-correction",
    title: "Paint Correction",
    tagline: "Erase swirls. Restore depth.",
    icon: Sparkles,
    description:
      "A multi-stage machine compound and polish process that physically removes oxidation, swirl marks, holograms, and light scratches from the clear coat — revealing the true color and gloss underneath.",
    price: "from $750",
    duration: "1 – 2 days",
    includes: [
      "Paint depth measurement",
      "Foam wash & full decon",
      "Two- to three-stage cut & polish",
      "Halogen/LED swirl inspection",
      "Final IPA wipe-down",
      "Carnauba sealant top-coat",
    ],
    ideal: "Cars with swirl marks, water spots, or dull, oxidized paint.",
  },
  {
    slug: "paint-protection-film",
    title: "Paint Protection Film (PPF)",
    tagline: "Self-healing armor for your paint.",
    icon: Shield,
    description:
      "An optically clear urethane film bonded to your paint to absorb rock chips, road rash, and minor abrasions. Self-healing top layer flows back to smooth with a little heat. Available in gloss or matte finish.",
    price: "from $1,800",
    duration: "2 – 4 days",
    warranty: "10 years",
    includes: [
      "Computer-cut precision templates",
      "Front bumper, hood & fender coverage (partial)",
      "Optional full-body wrap available",
      "Edge wrapping for invisible install",
      "Hydrophobic top-coat film option",
      "Lifetime install warranty",
    ],
    ideal: "New vehicles, exotics, and any car driven on highways.",
  },
  {
    slug: "interior-deep-detail",
    title: "Interior Deep Detail",
    tagline: "Factory-fresh, every surface.",
    icon: Car,
    description:
      "A full strip-down of the cabin: seats out (when needed), carpets steamed and extracted, leather conditioned, plastics restored, headliner refreshed. We finish with antimicrobial fog so the air smells as clean as the surfaces look.",
    price: "from $349",
    duration: "6 – 8 hours",
    includes: [
      "Full vacuum incl. seat tracks & vents",
      "Steam clean of all hard surfaces",
      "Carpet & upholstery shampoo + extraction",
      "Leather clean & condition",
      "Headliner spot treatment",
      "Trim & dashboard UV protection",
      "Antimicrobial cabin fog",
    ],
    ideal: "Family vehicles, lease returns, and post-pet cleanups.",
  },
  {
    slug: "hand-wash",
    title: "Hand Wash & Maintenance",
    tagline: "The wash your paint deserves.",
    icon: Droplets,
    description:
      "A swirl-safe maintenance wash using pH-neutral foam, microfiber mitts, and the two-bucket method. We refresh existing sealants and coatings to keep beading strong between full details.",
    price: "from $89",
    duration: "60 – 90 min",
    includes: [
      "Pre-rinse & snow foam",
      "Two-bucket hand wash",
      "Wheel face & barrel clean",
      "Tire dressing",
      "Spray sealant top-up",
      "Glass clean inside & out",
    ],
    ideal: "Coated cars and clients on a monthly maintenance plan.",
  },
  {
    slug: "engine-bay",
    title: "Engine Bay Detailing",
    tagline: "Concours-clean, top to bottom.",
    icon: SprayCan,
    description:
      "Sensitive electronics covered, then a controlled degrease and steam clean of the engine bay, followed by a UV-stable dressing on plastics, hoses, and trim. A quiet detail most people skip — and the first one judges look at.",
    price: "from $150",
    duration: "60 – 90 min",
    includes: [
      "Electronics & intake protection",
      "Low-pressure degrease",
      "Steam clean of bay & components",
      "Plastic & rubber dressing",
      "Hose, clamp & wire restoration",
    ],
    ideal: "Car shows, pre-sale prep, and meticulous owners.",
  },
  {
    slug: "headlight-restoration",
    title: "Headlight Restoration",
    tagline: "Clear lenses. Brighter nights.",
    icon: Eye,
    description:
      "We wet-sand yellowed and oxidized polycarbonate lenses through progressive grits, then machine-polish to optical clarity and seal with a UV-resistant top coat to prevent re-yellowing.",
    price: "from $120",
    duration: "60 – 120 min",
    warranty: "2 years",
    includes: [
      "Multi-grit wet sanding",
      "Machine compound & polish",
      "UV-resistant ceramic seal",
      "Both headlights treated",
    ],
    ideal: "Older daily drivers with hazy or yellowed lenses.",
  },
  {
    slug: "window-tinting",
    title: "Window Tinting",
    tagline: "Heat-blocking ceramic film.",
    icon: Sun,
    description:
      "Premium nano-ceramic film blocks up to 99% of UV rays and a high percentage of infrared heat without interfering with GPS, radio, or cellular signals. Computer-cut for a flawless edge.",
    price: "from $399",
    duration: "3 – 4 hours",
    warranty: "lifetime",
    includes: [
      "Computer-cut ceramic film",
      "Multiple VLT options (5% – 70%)",
      "Edge-to-edge install",
      "Lifetime warranty against bubbling/peeling",
      "Legal-shade consultation",
    ],
    ideal: "Daily drivers, hot climates, and privacy-conscious owners.",
  },
  {
    slug: "odor-sanitization",
    title: "Odor & Sanitization",
    tagline: "Neutralize, don't mask.",
    icon: Leaf,
    description:
      "Smoke, pets, mildew, spilled milk — odors live deep in fabric and HVAC ducts. We use enzyme cleaners, ozone generation, and antimicrobial fog to oxidize odors at the molecular level rather than cover them.",
    price: "from $95",
    duration: "2 – 4 hours",
    includes: [
      "Source identification & deep clean",
      "Enzyme treatment on fabrics",
      "Ozone generator cycle",
      "HVAC duct sanitization fog",
      "Final neutral-scent finish",
    ],
    ideal: "Used car prep, smoker vehicles, and post-incident cleanups.",
  },
  {
    slug: "convertible-top",
    title: "Convertible Top Care",
    tagline: "Restore and re-protect soft tops.",
    icon: Wind,
    description:
      "Fabric and vinyl tops degrade in UV and acid rain. We deep-clean stitching and grain, optionally re-dye faded canvas, and seal with a hydrophobic protectant that beads water for months.",
    price: "from $180",
    duration: "2 – 3 hours",
    includes: [
      "Deep brush & extraction wash",
      "Mildew & bird-etch spot treatment",
      "Optional re-dye for faded fabric",
      "Hydrophobic UV sealant",
    ],
    ideal: "Soft-top roadsters and weekend drop-tops.",
  },
  {
    slug: "wheels-off",
    title: "Wheels Off Detail",
    tagline: "Restore every surface, even the hidden ones.",
    icon: Wrench,
    description:
      "All four wheels removed for full-face, barrel, and lug-pocket cleaning, brake caliper detailing, and an optional ceramic coat to repel brake dust. Wheel wells deep-cleaned and re-dressed.",
    price: "from $260",
    duration: "4 – 6 hours",
    includes: [
      "Wheels off all four corners",
      "Face, barrel & lug detail",
      "Wheel well clean & dress",
      "Brake caliper detail",
      "Optional wheel ceramic coating",
      "Torqued to spec on reinstall",
    ],
    ideal: "Performance cars and show-prep details.",
  },
  {
    slug: "ev-hypercar",
    title: "EV & Hypercar Service",
    tagline: "Bespoke care for the rare and electric.",
    icon: Zap,
    description:
      "From Tesla soft paint to Pagani Bianco Benny, modern finishes need a touch that's gentler than ever. We coordinate with manufacturer specs, use approved products only, and document the work in detail.",
    price: "by quote",
    duration: "1 – 5 days",
    includes: [
      "Manufacturer-approved chemistry",
      "Soft-paint-safe correction",
      "High-energy battery isolation",
      "Photographic documentation",
      "White-glove pickup & delivery",
    ],
    ideal: "EVs, exotics, and limited-production vehicles.",
  },
];

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return services.find((s) => s.slug === slug);
}