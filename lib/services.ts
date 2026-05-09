export interface Service {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  fromPrice: number; // GBP
  duration: string;
  bullets: string[];
  icon: "ambient" | "starlight" | "carplay" | "ghost" | "camera";
}

export const SERVICES: Service[] = [
  {
    id: "ambient",
    slug: "ambient-lighting",
    name: "Ambient Lighting",
    tagline: "Glow that follows your mood",
    description:
      "App-controlled multi-zone interior lighting with millions of colour combinations. Wired into the OEM trim — no exposed strips, no rattles, factory-clean finish.",
    fromPrice: 449,
    duration: "1 day",
    bullets: [
      "11–64 zone configurations",
      "Bluetooth + app control",
      "Music sync & ignition fade",
      "Full OEM trim integration",
    ],
    icon: "ambient",
  },
  {
    id: "starlight",
    slug: "starlight-roof",
    name: "Starlight Roof",
    tagline: "A galaxy in your headliner",
    description:
      "Hand-installed fibre-optic starlight headliner inspired by the Rolls-Royce Phantom. Choose constellations, shooting stars, and twinkle patterns to match your interior.",
    fromPrice: 899,
    duration: "2–3 days",
    bullets: [
      "400 / 800 / 1200 fibre packages",
      "Optional shooting stars",
      "Custom constellation maps",
      "Lifetime fibre warranty",
    ],
    icon: "starlight",
  },
  {
    id: "carplay",
    slug: "carplay-android-auto",
    name: "CarPlay & Android Auto",
    tagline: "Wireless, in any car",
    description:
      "OEM-grade wireless CarPlay and Android Auto retrofits for cars that never came with it — or only came with the wired version. Plug-and-play on most modern marques.",
    fromPrice: 199,
    duration: "1–2 hours",
    bullets: [
      "Wireless CarPlay & AA",
      "Mirrorlink for older models",
      "Reverse camera passthrough",
      "OEM look & feel",
    ],
    icon: "carplay",
  },
  {
    id: "ghost",
    slug: "ghost-immobiliser",
    name: "Ghost Immobiliser",
    tagline: "Insurance-approved security",
    description:
      "Autowatch Ghost II — a TASSA-verified, undetectable immobiliser. Disarms with a custom PIN entered through your existing factory buttons. No key fobs to clone.",
    fromPrice: 449,
    duration: "1 day",
    bullets: [
      "TASSA & Thatcham verified",
      "Custom PIN sequence",
      "Service mode for valets",
      "Emergency override code",
    ],
    icon: "ghost",
  },
  {
    id: "cameras",
    slug: "dash-reverse-cameras",
    name: "Dash & Reverse Cameras",
    tagline: "Eyes on every angle",
    description:
      "Front, rear and cabin 4K dash cameras with parking mode, plus high-resolution reverse cameras integrated into your factory screen.",
    fromPrice: 299,
    duration: "Half day",
    bullets: [
      "4K front + 1440p rear",
      "Hardwire kit included",
      "24/7 parking mode",
      "OEM screen integration",
    ],
    icon: "camera",
  },
];
