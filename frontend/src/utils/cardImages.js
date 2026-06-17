import animalPhotos from "./animalPhotos.json";

const palettes = {
  tiger: ["#264D22", "#D97706", "#F5D0A9"],
  elephant: ["#3F3F46", "#6B7280", "#D6D3D1"],
  snow: ["#1D4ED8", "#93C5FD", "#E0F2FE"],
  rhino: ["#0F766E", "#14B8A6", "#CCFBF1"],
  bird: ["#1E3A8A", "#38BDF8", "#DBEAFE"],
  reptile: ["#166534", "#65A30D", "#DCFCE7"],
  deer: ["#7C2D12", "#F59E0B", "#FDE68A"],
  forest: ["#14532D", "#16A34A", "#DCFCE7"],
  wetland: ["#155E75", "#06B6D4", "#CFFAFE"],
  grassland: ["#854D0E", "#FACC15", "#FEF9C3"],
  mountain: ["#334155", "#94A3B8", "#E2E8F0"],
  tropical: ["#0F766E", "#22C55E", "#DCFCE7"],
  ranger: ["#9A3412", "#FB923C", "#FFEDD5"],
  vet: ["#991B1B", "#F87171", "#FEE2E2"],
  guide: ["#6D28D9", "#A78BFA", "#F3E8FF"],
  manager: ["#1D4ED8", "#60A5FA", "#DBEAFE"],
  caretaker: ["#166534", "#4ADE80", "#DCFCE7"],
  default: ["#1F2937", "#4B5563", "#E5E7EB"],
};

function svgDataUri(svg) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function coverSvg({ title, subtitle, icon, palette }) {
  const [dark, mid, light] = palette;
  const safeTitle = String(title ?? "").slice(0, 28);
  const safeSubtitle = String(subtitle ?? "").slice(0, 40);

  return svgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 700" role="img" aria-label="${safeTitle}">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${dark}"/>
          <stop offset="60%" stop-color="${mid}"/>
          <stop offset="100%" stop-color="${light}"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="700" fill="url(#bg)"/>
      <circle cx="950" cy="130" r="110" fill="rgba(255,255,255,0.18)"/>
      <circle cx="1025" cy="185" r="48" fill="rgba(255,255,255,0.14)"/>
      <path d="M0 535 C160 470 255 470 390 520 C520 565 650 585 840 512 C970 462 1080 470 1200 520 L1200 700 L0 700 Z" fill="rgba(10,30,18,0.28)"/>
      <path d="M0 590 C190 545 360 580 500 618 C655 660 820 635 1030 560 C1090 540 1140 540 1200 560 L1200 700 L0 700 Z" fill="rgba(255,255,255,0.12)"/>
      <text x="84" y="315" fill="white" font-size="62" font-weight="700" font-family="Segoe UI, Arial, sans-serif">${safeTitle}</text>
      <text x="84" y="375" fill="rgba(255,255,255,0.84)" font-size="30" font-family="Segoe UI, Arial, sans-serif">${safeSubtitle}</text>
      <rect x="84" y="420" width="160" height="8" rx="4" fill="rgba(255,255,255,0.7)"/>
    </svg>
  `);
}

function byKeyword(text, mapping, fallback) {
  const lower = String(text ?? "").toLowerCase();
  for (const [keyword, value] of mapping) {
    if (lower.includes(keyword)) return value;
  }
  return fallback;
}

function animalTheme(species) {
  return byKeyword(
    species,
    [
      ["tiger", { palette: palettes.tiger, icon: "TG" }],
      ["elephant", { palette: palettes.elephant, icon: "EL" }],
      ["snow leopard", { palette: palettes.snow, icon: "SL" }],
      ["leopard", { palette: palettes.tiger, icon: "LP" }],
      ["rhino", { palette: palettes.rhino, icon: "RH" }],
      ["eagle", { palette: palettes.bird, icon: "EA" }],
      ["owl", { palette: palettes.bird, icon: "OW" }],
      ["hornbill", { palette: palettes.bird, icon: "HB" }],
      ["python", { palette: palettes.reptile, icon: "PY" }],
      ["cobra", { palette: palettes.reptile, icon: "CB" }],
      ["crocodile", { palette: palettes.wetland, icon: "CR" }],
      ["gharial", { palette: palettes.wetland, icon: "GH" }],
      ["deer", { palette: palettes.deer, icon: "DR" }],
      ["bear", { palette: palettes.forest, icon: "BE" }],
      ["wolf", { palette: palettes.mountain, icon: "WF" }],
      ["lion", { palette: palettes.grassland, icon: "LN" }],
      ["panda", { palette: palettes.forest, icon: "PA" }],
      ["tortoise", { palette: palettes.grassland, icon: "TO" }],
      ["pangolin", { palette: palettes.forest, icon: "PG" }],
      ["nilgai", { palette: palettes.grassland, icon: "NG" }],
    ],
    { palette: palettes.default, icon: "AN" },
  );
}

function getAnimalPhoto(speciesName, animalId, animalName) {
  const lowerSpecies = String(speciesName ?? "").toLowerCase();
  
  // 1. Group similar/identical species to single high-quality verified photos
  if (lowerSpecies.includes("tiger")) {
    return "/animals_gallery/bengal_tiger/image_1.jpg";
  }
  if (lowerSpecies.includes("elephant")) {
    return "/animals_gallery/indian_elephant/image_1.png";
  }
  if (lowerSpecies.includes("lion")) {
    return "/animals_gallery/african_lion/image_1.jpg";
  }
  if (lowerSpecies.includes("rhino")) {
    return "/animals_gallery/indian_rhinoceros/image_1.jpg";
  }
  if (lowerSpecies.includes("cobra")) {
    return "/animals_gallery/indian_cobra/image_1.jpg";
  }
  if (lowerSpecies.includes("eagle")) {
    return "/animals_gallery/black_eagle/image_1.png";
  }
  if (lowerSpecies.includes("leopard")) {
    return "/animals_gallery/snow_leopard/image_1.jpg";
  }
  if (lowerSpecies.includes("crocodile") || lowerSpecies.includes("gharial")) {
    return "/animals_gallery/gharial/image_1.jpg";
  }
  if (lowerSpecies.includes("panda")) {
    return "/animals_gallery/red_panda/image_1.jpg";
  }
  
  // 2. Direct folder-based matching for other species using the first image from index
  const cleanSpecies = lowerSpecies.replace(/[^a-z0-9]/g, "");
  let bestKey = null;
  for (const key of Object.keys(animalPhotos)) {
    const cleanKey = key.replace(/[^a-z0-9]/g, "");
    if (cleanSpecies.includes(cleanKey) || cleanKey.includes(cleanSpecies)) {
      bestKey = key;
      break;
    }
  }
  
  if (bestKey) {
    const photos = animalPhotos[bestKey];
    if (photos && photos.length > 0) {
      // Return the first photo directly to ensure consistency and clean visibility
      return photos[0];
    }
  }
  
  return null;
}

export function getAnimalImage(animal) {
  const species =
    animal.species ?? animal.Species_detail?.Species_Name ?? "Resident Animal";
  const habitat =
    animal.habitat ?? animal.Habitat_detail?.Location ?? "Sanctuary Zone";
  const name = animal.name ?? animal.Animal_Name ?? "Resident";
  const id = animal.id ?? animal.Animal_ID ?? 0;

  const photo = getAnimalPhoto(species, id, name);
  if (photo) return photo;

  const theme = animalTheme(species);
  return coverSvg({
    title: name,
    subtitle: `${species} • ${habitat}`,
    icon: theme.icon,
    palette: theme.palette,
  });
}

export function getSpeciesImage(species) {
  const name = species.name ?? species.Species_Name ?? "Species";
  const category = species.category ?? species.Category ?? "Wildlife";
  const status =
    species.endangeredLevel ?? species.Endangered_Level ?? "Protected";

  const photo = getAnimalPhoto(name);
  if (photo) return photo;

  const theme = animalTheme(name);
  return coverSvg({
    title: name,
    subtitle: `${category} • ${status}`,
    icon: theme.icon,
    palette: theme.palette,
  });
}

function getHabitatPhoto(habitatType) {
  const type = String(habitatType ?? "").toLowerCase();
  if (type.includes("forest")) return "/habitats_gallery/forest.jpg";
  if (type.includes("grassland")) return "/habitats_gallery/grassland.jpg";
  if (type.includes("wetland")) return "/habitats_gallery/wetland.jpg";
  if (type.includes("savanna")) return "/habitats_gallery/savanna.jpg";
  if (type.includes("desert")) return "/habitats_gallery/desert.jpg";
  if (type.includes("mountain")) return "/habitats_gallery/mountain.jpg";
  if (type.includes("coastal")) return "/habitats_gallery/coastal.jpg";
  if (type.includes("tropical")) return "/habitats_gallery/tropical.jpg";
  if (type.includes("alpine")) return "/habitats_gallery/alpine.jpg";
  return null;
}

export function getHabitatImage(habitat) {
  const type = habitat.Habitat_Type ?? habitat.type ?? "Habitat";
  const location = habitat.Location ?? habitat.location ?? "Sanctuary Zone";

  const photo = getHabitatPhoto(type);
  if (photo) return photo;

  const theme = byKeyword(
    type,
    [
      ["forest", { palette: palettes.forest, icon: "F" }],
      ["wetland", { palette: palettes.wetland, icon: "W" }],
      ["grassland", { palette: palettes.grassland, icon: "G" }],
      ["savanna", { palette: palettes.grassland, icon: "S" }],
      ["mountain", { palette: palettes.mountain, icon: "M" }],
      ["tropical", { palette: palettes.tropical, icon: "T" }],
      ["coastal", { palette: palettes.wetland, icon: "C" }],
      ["desert", { palette: palettes.grassland, icon: "D" }],
      ["alpine", { palette: palettes.snow, icon: "A" }],
    ],
    { palette: palettes.default, icon: "H" },
  );
  return coverSvg({
    title: location,
    subtitle: `${type} habitat zone`,
    icon: theme.icon,
    palette: theme.palette,
  });
}

export function getStaffImage(member) {
  const role = member.Role ?? member.role ?? "Staff";
  const theme = byKeyword(
    role,
    [
      ["veterinarian", { palette: palettes.vet, icon: "V" }],
      ["ranger", { palette: palettes.ranger, icon: "R" }],
      ["guide", { palette: palettes.guide, icon: "G" }],
      ["manager", { palette: palettes.manager, icon: "M" }],
      ["caretaker", { palette: palettes.caretaker, icon: "C" }],
    ],
    { palette: palettes.default, icon: "S" },
  );
  const [dark, mid] = theme.palette;
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 240" role="img" aria-label="${role}">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${dark}"/>
          <stop offset="100%" stop-color="${mid}"/>
        </linearGradient>
        <radialGradient id="glow" cx="50%" cy="45%" r="45%">
          <stop offset="0%" stop-color="rgba(255,255,255,0.22)"/>
          <stop offset="100%" stop-color="rgba(255,255,255,0)"/>
        </radialGradient>
      </defs>
      <rect width="400" height="240" fill="url(#bg)"/>
      <rect width="400" height="240" fill="url(#glow)"/>
      <circle cx="340" cy="30"  r="70"  fill="rgba(255,255,255,0.07)"/>
      <circle cx="370" cy="220" r="90"  fill="rgba(255,255,255,0.05)"/>
      <circle cx="20"  cy="200" r="50"  fill="rgba(255,255,255,0.06)"/>
      <circle cx="200" cy="120" r="62"  fill="rgba(255,255,255,0.13)"/>
      <circle cx="200" cy="120" r="46"  fill="rgba(255,255,255,0.13)"/>
      <rect x="0" y="195" width="400" height="45" fill="rgba(0,0,0,0.28)"/>
      <text x="200" y="226" fill="rgba(255,255,255,0.9)" font-size="17" font-weight="600"
            text-anchor="middle" font-family="Segoe UI, Arial, sans-serif"
            letter-spacing="2">${String(role).toUpperCase()}</text>
    </svg>
  `;
  return svgDataUri(svg);
}
