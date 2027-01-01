export type Project = {
  slug: string;
  name: string;
  figure?: string;
  kind: "Energy storage" | "Solar" | "EV charging" | "Developments";
  status: "Delivered" | "Ongoing";
  text: string;
  alt: string;
};

/** Each slug has a clean photo (/projects/<slug>.webp) and the full artwork (<slug>-poster.webp). */
export const PROJECTS: Project[] = [
  {
    slug: "bess-800kva", name: "Super Saver Supermarket", figure: "800 kW",
    kind: "Energy storage", status: "Delivered",
    text: "A battery energy storage system that keeps the store lit, cool and trading, with reliable, uninterrupted electricity.",
    alt: "Super Saver Supermarket and its car park lit up at night",
  },
  {
    slug: "river-solar", name: "Riverside solar estate", figure: "1.6 MW",
    kind: "Solar", status: "Delivered",
    text: "Rooftop solar across a riverside retreat, now generating around 1.6 MW of clean energy.",
    alt: "Aerial view of solar roofs on a riverside estate",
  },
  {
    slug: "residential-500kwh", name: "Residential apartments", figure: "500 kW",
    kind: "Energy storage", status: "Delivered",
    text: "Solar and energy storage working together to power a whole residential building.",
    alt: "Five storey apartment building powered by PCE",
  },
  {
    slug: "factory-rooftop", name: "Industrial rooftop array",
    kind: "Solar", status: "Delivered",
    text: "A high energy density design that saves space, simplifies site selection and integrates neatly with the roof.",
    alt: "Aerial view of solar panels on an industrial roof",
  },
  {
    slug: "battery-wall", name: "Modular battery wall",
    kind: "Energy storage", status: "Delivered",
    text: "Six stacked battery towers with their inverters, installed cleanly along a single wall with Dyque equipment.",
    alt: "Row of white Dyque battery towers and inverters",
  },
  {
    slug: "bess-cabinets", name: "Commercial storage cabinets",
    kind: "Energy storage", status: "Delivered",
    text: "Outdoor battery cabinets in a ventilated enclosure, with clear status lights and emergency stop controls.",
    alt: "Dyque battery storage cabinets under a protective roof",
  },
  {
    slug: "ev-charging-hub", name: "Containerised EV charging",
    kind: "EV charging", status: "Delivered",
    text: "A fast, scalable charging station for businesses, estates and public locations, built from containers.",
    alt: "Containerised PCE charging station with three chargers",
  },
  {
    slug: "bourdillon", name: "39 Bourdillon",
    kind: "Developments", status: "Delivered",
    text: "A high-rise development powered by PCE in partnership with Dyque.",
    alt: "The 39 Bourdillon tower",
  },
  {
    slug: "echelon-towers", name: "Echelon twin towers",
    kind: "Developments", status: "Ongoing",
    text: "Echelon Properties’ mixed-use towers, with power by Phoenix Creed Energy.",
    alt: "Design view of the Echelon twin towers at dusk",
  },
  {
    slug: "echelon-residences", name: "Echelon residences",
    kind: "Developments", status: "Ongoing",
    text: "A boutique residential block by Echelon Properties, powered by PCE.",
    alt: "Design view of the Echelon residences",
  },
];

export const photo = (p: Project) => `/projects/${p.slug}.webp`;
export const poster = (p: Project) => `/projects/${p.slug}-poster.webp`;
