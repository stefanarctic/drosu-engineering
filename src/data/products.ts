import ecuImg from "@/assets/demo/ecu.png";
import exhaustImg from "@/assets/demo/exhaust.png";
import intercoolerImg from "@/assets/demo/intercooler.png";
import coiloversImg from "@/assets/demo/coilovers.png";
import armsImg from "@/assets/demo/arms.png";
import brakesImg from "@/assets/demo/brakes.png";

export type ProductCategory = "Engine" | "Chassis" | "Brakes";

export interface Product {
  id: string;
  cat: ProductCategory;
  name: string;
  desc: string;
  long: string;
  specs: string[];
  priceNum: number;
  img: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "ecu",
    cat: "Engine",
    name: "Stage 2 ECU remap",
    desc: "Custom dyno calibration — power, response and clean fueling on pump gas.",
    long: "A calibration developed on the bench and verified on the dyno, matched to your hardware and fuel. We optimize ignition, boost and fueling for a stronger mid-range, sharper throttle response and safe, repeatable power on pump gas.",
    specs: [
      "+62 whp / +80 Nm typical",
      "Safe on 95/98 pump gas",
      "Live dyno + remote support",
      "OBD flash, fully reversible",
    ],
    priceNum: 690,
    img: ecuImg,
  },
  {
    id: "exhaust",
    cat: "Engine",
    name: "Turbo-back exhaust",
    desc: "3\" stainless system with a sports cat. Maximum flow, no cabin drone.",
    long: "A complete turbo-back system in T304 stainless, mandrel-bent for maximum flow and fitted with a high-flow sports cat. Tuned sound: a decisive note under load, without drone at cruise.",
    specs: [
      "T304 stainless 3\"",
      "200-cpsi sports cat",
      "Mandrel-bent, TIG-welded",
      "Direct bolt-on fitment",
    ],
    priceNum: 1150,
    img: exhaustImg,
  },
  {
    id: "intercooler",
    cat: "Engine",
    name: "Intercooler kit",
    desc: "Bar-and-plate core and cast end tanks for stable intake temperatures.",
    long: "A high-capacity bar-and-plate core with cast end tanks that keeps intake temperatures stable on repeated pulls. It removes heat soak so power stays consistent on track and on back-to-back runs.",
    specs: [
      "Bar-and-plate core",
      "Cast alloy end tanks",
      "Stable IATs under load",
      "Complete direct-fit kit",
    ],
    priceNum: 780,
    img: intercoolerImg,
  },
  {
    id: "coilovers",
    cat: "Chassis",
    name: "Coilover suspension",
    desc: "32-way damping and adjustable ride height. Street-to-track range.",
    long: "Monotube coilovers with 32-way damping and independent height adjustment. Composed on the road, and flat, confident body control on track.",
    specs: [
      "32-way damping",
      "Adjustable ride height",
      "Monotube design",
      "Street to track range",
    ],
    priceNum: 1490,
    img: coiloversImg,
  },
  {
    id: "arms",
    cat: "Chassis",
    name: "Adjustable control arms",
    desc: "Spherical-bearing arms for precise camber and caster correction.",
    long: "Control arms with spherical bearings that restore correct geometry on lowered cars and unlock precise camber and caster adjustment. Sharper turn-in and predictable alignment settings.",
    specs: [
      "Spherical bearings",
      "Camber and caster adjustment",
      "Adjustable length",
      "Track-rated hardware",
    ],
    priceNum: 520,
    img: armsImg,
  },
  {
    id: "brakes",
    cat: "Brakes",
    name: "Big brake kit",
    desc: "6-piston calipers, two-piece floating discs and braided lines.",
    long: "A 6-piston big brake kit with two-piece floating discs and braided lines for strong, fade-free braking. A firmer pedal and the thermal capacity for aggressive street driving and track use.",
    specs: [
      "6-piston calipers",
      "380mm two-piece discs",
      "Stainless braided lines",
      "Track pad options",
    ],
    priceNum: 2200,
    img: brakesImg,
  },
];

export const PRODUCT_FILTERS = ["All", "Engine", "Chassis", "Brakes"] as const;

export type ProductFilter = (typeof PRODUCT_FILTERS)[number];

export function formatMoney(n: number): string {
  return "€" + n.toLocaleString("en-US");
}
