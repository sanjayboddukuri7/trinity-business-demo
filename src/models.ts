// The four business models. Businesses, people, prices and reviews are made up for the prototype.
// Photos are free-to-use images from Unsplash (https://unsplash.com/license), credited in each site's footer.
import type { Theme } from "./trinity/kit";

export const photoUrl = (id: string, w: number) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;
export const creditUrl = (by: string) => `https://unsplash.com/@${by}?utm_source=trinity_business_prototype&utm_medium=referral`;
export type Photo = { id: string; by: string };
const P = (id: string, by: string): Photo => ({ id, by });

export type ModelInfo = { slug: string; name: string; kind: string; usedBy: string; special: string; hero: Photo; color: string; theme: Theme };

export const MODELS: ModelInfo[] = [
  {
    slug: "dental",
    name: "SmileCraft Dental",
    kind: "Clinic & doctor",
    usedBy: "Dental, skin, eye and physiotherapy clinics, doctors, diagnostic labs",
    special: "Treatments you can slide through, a before/after smile slider and appointment requests",
    hero: P("1629909613654-28e377c37b09", "benyamin_bohlouli"),
    color: "#0F766E",
    theme: { bg: "#F7FBFA", text: "#0B2A28", muted: "#4F6B68", accent: "#0F766E", accentText: "#FFFFFF", card: "#FFFFFF", line: "#DCEBE8", soft: "#E8F4F1", display: '"Fraunces", Georgia, serif' },
  },
  {
    slug: "ca-firm",
    name: "Rao & Iyer Associates",
    kind: "Chartered accountants & consultants",
    usedBy: "CA firms, tax consultants, lawyers, financial advisors, consultancies",
    special: "A live compliance calendar with the next tax deadlines, and a service finder",
    hero: P("1517048676732-d65bc937f952", "mainermedia"),
    color: "#1E3A8A",
    theme: { bg: "#F6F3EC", text: "#141B2D", muted: "#525A6B", accent: "#1E3A8A", accentText: "#FFFFFF", card: "#FFFFFF", line: "#E2DCCD", soft: "#ECE6D8", display: '"Playfair Display", Georgia, serif' },
  },
  {
    slug: "builder",
    name: "BuildRight Constructions",
    kind: "Builder & construction company",
    usedBy: "Builders, contractors, architects, real estate developers, interior firms",
    special: "A construction cost estimator, live project progress and a scroll-drawn build timeline",
    hero: P("1632398461363-741a64493ab6", "iparthsavani"),
    color: "#FACC15",
    theme: { bg: "#0E0E0C", text: "#F4F2EC", muted: "#A8A394", accent: "#FACC15", accentText: "#14120A", card: "#181816", line: "#2B2A25", soft: "#1F1E1A", display: '"Space Grotesk", Inter, sans-serif', dark: true },
  },
  {
    slug: "home-services",
    name: "FixIt Home Services",
    kind: "Home & local services",
    usedBy: "Cleaning, AC repair, plumbing, pest control, electricians, movers",
    special: "Pick a service, see the price, choose a slot and book in under a minute",
    hero: P("1758273705627-937374bfa978", "silverkblack"),
    color: "#2563EB",
    theme: { bg: "#F5F8FF", text: "#0F1B3D", muted: "#4B587A", accent: "#2563EB", accentText: "#FFFFFF", card: "#FFFFFF", line: "#DCE4F7", soft: "#E8EEFD", display: '"Space Grotesk", Inter, sans-serif' },
  },
];

export const PH = {
  dentalChair: P("1629909613654-28e377c37b09", "benyamin_bohlouli"),
  dentistTalk: P("1777331903190-341a3dd0441b", "harold_angus"),
  waiting: P("1762625570087-6d98fca29531", "amyvosters"),
  xray: P("1588776814546-1ffcf47267a5", "jonathanborba"),
  aligners: P("1564420228450-d9a5bc8d6565", "candid"),
  smile: P("1489278353717-f64c6ee8a4d2", "jblesly"),
  implant: P("1593022356769-11f762e25ed9", "jonathanborba"),
  meeting: P("1517048676732-d65bc937f952", "mainermedia"),
  papers: P("1554224155-6726b3ff858f", "kellysikkema"),
  review: P("1772588627373-729b0f47e5bb", "kellysikkema"),
  table: P("1630487656049-6db93a53a7e9", "minakko"),
  calc: P("1713461983836-de0a45009424", "jakubzerdzicki"),
  team: P("1758518731706-be5d5230e5a5", "silverkblack"),
  scaffold: P("1632398461363-741a64493ab6", "iparthsavani"),
  towers: P("1630061712710-2539eb457c55", "iparthsavani"),
  workers: P("1577199001468-44c049e7603f", "ess_vee_production_house"),
  architect: P("1503387762-592deb58ef4e", "d_mccullough"),
  house: P("1721815693498-cc28507c0ba2", "nakshabanwao"),
  villa: P("1613977257363-707ba9348227", "johnfo"),
  dusk: P("1757524492552-d47a66a2b63e", "vettexan"),
  sunset: P("1630309904321-4f320230bced", "nuvolephotos"),
  vacuum: P("1758273705627-937374bfa978", "silverkblack"),
  floor: P("1740657254989-42fe9c3b8cce", "purocleanoffortworth"),
  plumber: P("1749532125405-70950966b0e5", "bhagya_laxmi"),
  ac: P("1762341123870-d706f257a12e", "zulfugarkarimov"),
  heater: P("1676210134190-3f2c0d5cf58d", "shaker_jpg"),
  gloves: P("1758272421751-963195322eaa", "silverkblack"),
};

export const getModel = (slug: string) => MODELS.find((m) => m.slug === slug);
export const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
