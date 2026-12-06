/* ============================================================
   TRACKER ESPRITS FORTNITE – app.js
   ============================================================ */

"use strict";

// ── Données des sprites ──────────────────────────────────────

const SPRITES = [
  {
    id: "WATER",
    nom: "Eau",
    rarity: "Rare",
    slug: "water",
    season: "Chapitre 7 - Saison 3",
  },
  { id: "EARTH", nom: "Terre", rarity: "Rare", slug: "earth" },
  { id: "FIRE", nom: "Feu", rarity: "Rare", slug: "fire" },
  { id: "FISHY", nom: "Poiscaille", rarity: "Rare", slug: "fishy" },
  { id: "AIR", nom: "Air", rarity: "Rare", slug: "air" },
  { id: "DUCK", nom: "Canard", rarity: "Epic", slug: "duck" },
  { id: "GHOST", nom: "Fantome", rarity: "Epic", slug: "ghost" },
  { id: "DEMON", nom: "Demon", rarity: "Epic", slug: "demon" },
  { id: "KING", nom: "Roi", rarity: "Epic", slug: "king" },
  { id: "AURA", nom: "Aura", rarity: "Epic", slug: "drifter" },
  { id: "STRIKER", nom: "Buteur", rarity: "Epic", slug: "soccer" },
  { id: "DREAM", nom: "Reve", rarity: "Legendary", slug: "dream" },
  { id: "PUNK", nom: "Punk", rarity: "Legendary", slug: "punk" },
  { id: "BOSS", nom: "Boss", rarity: "Legendary", slug: "boss" },
  { id: "SEVEN", nom: "Seven", rarity: "Legendary", slug: "seven" },
  { id: "PEELY", nom: "Peeky Peely", rarity: "Legendary", slug: "peely" },
  { id: "LLAMA", nom: "Lootin' Llama", rarity: "Legendary", slug: "llama" },
  { id: "BATMAN", nom: "Batman", rarity: "Mythic", slug: "fossilmeal" },
  { id: "GRIMREAPER", nom: "Faucheuse", rarity: "Mythic", slug: "grimreaper" },
  { id: "ZEROPOINT", nom: "Point Zero", rarity: "Mythic", slug: "zeropoint" },
  {
    id: "BURNTPEANUT",
    nom: "Cacahuete Grillee",
    rarity: "Mythic",
    slug: "theburntpeanut",
  },
  { id: "VINIJR", nom: "Vini Jr.", rarity: "Mythic", slug: "cokeparmesan" },
  { id: "POLLO", nom: "Pollo", rarity: "Mythic", slug: "companystargazer" },
  { id: "JOHNWICK", nom: "John Wick", rarity: "Mythic", slug: "fillergrunt" },
  {
    id: "IRONMOUSE",
    nom: "Ironmouse",
    rarity: "Mythic",
    slug: "pedicureantacid",
  },
  {
    id: "BUSH",
    nom: "Buisson",
    rarity: "Rare",
    slug: "c7s4/bush",
    season: "Chapitre 7 - Saison 4",
  },
  {
    id: "ADVENTURE",
    nom: "Aventure",
    rarity: "Rare",
    slug: "c7s4/adventure",
    season: "Chapitre 7 - Saison 4",
  },
  {
    id: "8BIT",
    nom: "8-Bit",
    rarity: "Rare",
    slug: "c7s4/eightbit",
    season: "Chapitre 7 - Saison 4",
  },
  {
    id: "JONESY",
    nom: "Jonesy",
    rarity: "Rare",
    slug: "c7s4/jonesy",
    season: "Chapitre 7 - Saison 4",
  },
  {
    id: "STORMSCOUT",
    nom: "Eclaireur de Tempete",
    rarity: "Rare",
    slug: "c7s4/stormscout",
    season: "Chapitre 7 - Saison 4",
  },
  {
    id: "MEGAMAN",
    nom: "Mega Man",
    rarity: "Rare",
    slug: "c7s4/megaman",
    season: "Chapitre 7 - Saison 4",
  },
  {
    id: "ONIGIRI",
    nom: "Onigiri",
    rarity: "Rare",
    slug: "c7s4/onigiri",
    season: "Chapitre 7 - Saison 4",
  },
  {
    id: "BIRTHDAY",
    nom: "Anniversaire",
    rarity: "Rare",
    slug: "c7s4/birthday",
    season: "Chapitre 7 - Saison 4",
  },
  {
    id: "SONIC",
    nom: "Sonic",
    rarity: "Epic",
    slug: "c7s4/sonic",
    season: "Chapitre 7 - Saison 4",
  },
  {
    id: "TAILS",
    nom: "Tails",
    rarity: "Epic",
    slug: "c7s4/tails",
    season: "Chapitre 7 - Saison 4",
  },
  {
    id: "SHADOW",
    nom: "Shadow",
    rarity: "Epic",
    slug: "c7s4/shadow",
    season: "Chapitre 7 - Saison 4",
  },
  {
    id: "OVERSHIELD",
    nom: "Overshield",
    rarity: "Epic",
    slug: "c7s4/overshield",
    season: "Chapitre 7 - Saison 4",
  },
  {
    id: "MORGANA",
    nom: "Morgana",
    rarity: "Epic",
    slug: "c7s4/morgana",
    season: "Chapitre 7 - Saison 4",
  },
  {
    id: "DUMPSTERDIVE",
    nom: "Fouille-poubelle",
    rarity: "Epic",
    slug: "c7s4/dumpsterdive",
    season: "Chapitre 7 - Saison 4",
  },
  {
    id: "POND",
    nom: "Etang",
    rarity: "Epic",
    slug: "c7s4/pond",
    season: "Chapitre 7 - Saison 4",
  },
  {
    id: "JACKRABBIT",
    nom: "Lievre",
    rarity: "Legendary",
    slug: "c7s4/jackrabbit",
    season: "Chapitre 7 - Saison 4",
  },
  {
    id: "XRAY",
    nom: "X-Ray",
    rarity: "Legendary",
    slug: "c7s4/xray",
    season: "Chapitre 7 - Saison 4",
  },
  {
    id: "KILLSWITCH",
    nom: "Killswitch",
    rarity: "Legendary",
    slug: "c7s4/killswitch",
    season: "Chapitre 7 - Saison 4",
  },
  {
    id: "CRASHBANDICOOT",
    nom: "Crash Bandicoot",
    rarity: "Legendary",
    slug: "c7s4/crashbandicoot",
    season: "Chapitre 7 - Saison 4",
  },
  {
    id: "BLINKY",
    nom: "Blinky",
    rarity: "Legendary",
    slug: "c7s4/blinky",
    season: "Chapitre 7 - Saison 4",
  },
  {
    id: "THEDEER",
    nom: "Le Cerf",
    rarity: "Legendary",
    slug: "c7s4/thedeer",
    season: "Chapitre 7 - Saison 4",
  },
  {
    id: "VAMPIRE",
    nom: "Vampire",
    rarity: "Legendary",
    slug: "c7s4/vampire",
    season: "Chapitre 7 - Saison 4",
  },
  {
    id: "CROWN",
    nom: "Couronne",
    rarity: "Mythic",
    slug: "c7s4/crown",
    season: "Chapitre 7 - Saison 4",
  },
  {
    id: "KLOMBO",
    nom: "Klombo",
    rarity: "Mythic",
    slug: "c7s4/klombo",
    season: "Chapitre 7 - Saison 4",
  },
  {
    id: "SPOOKYDASH",
    nom: "Ruée spectrale",
    rarity: "Mythic",
    slug: "c7s4/spookydash",
    season: "Chapitre 7 - Saison 4",
  },
  {
    id: "HONEY",
    nom: "Miel",
    rarity: "Epic",
    slug: "c7s4/honey",
    season: "Chapitre 7 - Saison 4",
  },
  {
    id: "ONEWISHWILLOW",
    nom: "One Wish Willow",
    rarity: "Mythic",
    slug: "c7s4/onewishwillow",
    season: "Chapitre 7 - Saison 4",
  },
  {
    id: "HALFPEELD",
    nom: "Halfpeel'd",
    rarity: "Rare",
    slug: "c7ms/halfpeeld",
    season: "Chapitre 7 - Treasure Hunters",
  },
  {
    id: "REPETE",
    nom: "Re-Pete",
    rarity: "Rare",
    slug: "c7ms/repete",
    season: "Chapitre 7 - Treasure Hunters",
  },
  {
    id: "BARRYO_FISH",
    nom: "Barry O'Fish",
    rarity: "Rare",
    slug: "c7ms/barryofish",
    season: "Chapitre 7 - Treasure Hunters",
  },
  {
    id: "EXMARKS",
    nom: "Exmarks",
    rarity: "Epic",
    slug: "c7ms/exmarks",
    season: "Chapitre 7 - Treasure Hunters",
  },
  {
    id: "PLUNDARRGH",
    nom: "Plundarrgh",
    rarity: "Mythic",
    slug: "c7ms/plundarrgh",
    season: "Chapitre 7 - Treasure Hunters",
  },
  {
    id: "CHESTER",
    nom: "Chester",
    rarity: "Epic",
    slug: "c7ms/chester",
    season: "Chapitre 7 - Treasure Hunters",
  },
  {
    id: "WAYFINDER",
    nom: "Wayfinder",
    rarity: "Rare",
    slug: "c7ms/wayfinder",
    season: "Chapitre 7 - Treasure Hunters",
  },
  {
    id: "KELPER",
    nom: "Kelper",
    rarity: "Epic",
    slug: "c7ms/kelper",
    season: "Chapitre 7 - Treasure Hunters",
  },
  {
    id: "LILSQIBBLY",
    nom: "Lil' Squibbly",
    rarity: "Epic",
    slug: "c7ms/lilsquibbly",
    season: "Chapitre 7 - Treasure Hunters",
  },
  {
    id: "LILFLACKO",
    nom: "Lil' Flacko",
    rarity: "Legendary",
    slug: "c7ms/lilflacko",
    season: "Chapitre 7 - Treasure Hunters",
  },
  {
    id: "SWEETDREAMS",
    nom: "Sweet Dreams",
    rarity: "Mythic",
    slug: "c7ms/sweetdreams",
    season: "Chapitre 7 - Treasure Hunters",
  },
  {
    id: "TRANSPONDERSNAIL",
    nom: "Transponder Snail",
    rarity: "Legendary",
    slug: "c7ms/transpondersnail",
    season: "Chapitre 7 - Treasure Hunters",
  },
  {
    id: "LILUZIVERTJR",
    nom: "Lil' Uzi Vert Jr.",
    rarity: "Legendary",
    slug: "c7ms/liluzivertjr",
    season: "Chapitre 7 - Treasure Hunters",
  },
  {
    id: "ZEE",
    nom: "Zee",
    rarity: "Mythic",
    slug: "c7ms/zee",
    season: "Chapitre 7 - Treasure Hunters",
  },
  {
    id: "MINIMIKU",
    nom: "Mini Miku",
    rarity: "Mythic",
    slug: "c7ms/minimiku",
    season: "Chapitre 7 - Treasure Hunters",
  },
  {
    id: "SQUIPLASH",
    nom: "Squiplash",
    rarity: "Epic",
    slug: "c7ms/squiplash",
    season: "Chapitre 7 - Treasure Hunters",
  },
  {
    id: "SIROSCAR",
    nom: "Sir Oscar the Second",
    rarity: "Legendary",
    slug: "c7ms/siroscarthesecond",
    season: "Chapitre 7 - Treasure Hunters",
  },
  {
    id: "FIN",
    nom: "Fin",
    rarity: "Mythic",
    slug: "c8s1/fin",
    season: "Chapitre 6 - Infinite",
  },
  {
    id: "NOX",
    nom: "Nox",
    rarity: "Legendary",
    slug: "c8s1/nox",
    season: "Chapitre 6 - Infinite",
  },
  {
    id: "STITCHUP",
    nom: "Stitchup",
    rarity: "Epic",
    slug: "c8s1/stitchup",
    season: "Chapitre 6 - Infinite",
  },
  {
    id: "FIXEM",
    nom: "Fixem",
    rarity: "Epic",
    slug: "c8s1/fixem",
    season: "Chapitre 6 - Infinite",
  },
  {
    id: "DIRK",
    nom: "Dirk",
    rarity: "Legendary",
    slug: "c8s1/dirk",
    season: "Chapitre 6 - Infinite",
  },
  {
    id: "MADDIVAL",
    nom: "Maddival",
    rarity: "Epic",
    slug: "c8s1/maddival",
    season: "Chapitre 6 - Infinite",
  },
  {
    id: "SPECKS",
    nom: "Specks",
    rarity: "Rare",
    slug: "c8s1/specks",
    season: "Chapitre 6 - Infinite",
  },
  {
    id: "BURDIE",
    nom: "Burdie",
    rarity: "Epic",
    slug: "c8s1/burdie",
    season: "Chapitre 6 - Infinite",
  },
  {
    id: "DURRRY",
    nom: "Durrry",
    rarity: "Epic",
    slug: "c8s1/durrry",
    season: "Chapitre 6 - Infinite",
  },
  {
    id: "CAMMO",
    nom: "Cammo",
    rarity: "Legendary",
    slug: "c8s1/cammo",
    season: "Chapitre 6 - Infinite",
  },
];

const VARIANTS_BY_ID = {
  WATER: ["NORMAL", "GOLD", "GUMMY", "GALAXY", "GEM", "HOLOFOIL", "QUACK"],
  EARTH: ["NORMAL", "GOLD", "GUMMY", "GALAXY", "GEM", "CUBE", "QUACK"],
  FIRE: ["NORMAL", "GOLD", "GUMMY", "GALAXY", "HOLOFOIL", "CUBE", "QUACK"],
  FISHY: ["NORMAL", "GOLD", "GUMMY", "GALAXY", "CUBE"],
  AIR: ["NORMAL", "GOLD", "GUMMY", "GALAXY", "HOLOFOIL"],
  DUCK: ["NORMAL", "GOLD", "GUMMY", "GALAXY", "GEM"],
  GHOST: ["NORMAL", "GOLD", "GUMMY", "GALAXY", "HOLOFOIL"],
  DEMON: ["NORMAL", "GOLD", "GUMMY", "GALAXY", "GEM"],
  KING: ["NORMAL", "GOLD", "GUMMY", "GALAXY", "HOLOFOIL"],
  AURA: ["NORMAL", "GOLD", "GUMMY", "GALAXY", "GEM"],
  STRIKER: ["NORMAL", "GOLD", "GUMMY", "GALAXY", "HOLOFOIL"],
  DREAM: ["NORMAL", "GOLD", "GUMMY", "GALAXY", "CUBE"],
  PUNK: ["NORMAL", "GOLD", "GUMMY", "GALAXY", "CUBE"],
  BOSS: ["NORMAL", "GOLD", "GUMMY", "GALAXY", "CUBE"],
  SEVEN: ["NORMAL", "GOLD", "GUMMY", "GALAXY", "HOLOFOIL"],
  PEELY: ["NORMAL", "GOLD", "GUMMY", "GALAXY", "HOLOFOIL"],
  LLAMA: ["NORMAL", "GOLD", "GUMMY", "GALAXY", "GEM"],
  BATMAN: ["NORMAL", "GOLD", "GUMMY", "GALAXY", "HOLOFOIL", "CUBE"],
  GRIMREAPER: ["NORMAL", "GOLD", "GUMMY", "GALAXY", "GEM", "HOLOFOIL", "CUBE"],
  ZEROPOINT: [
    "NORMAL",
    "GOLD",
    "GUMMY",
    "GALAXY",
    "GEM",
    "HOLOFOIL",
    "CUBE",
    "QUACK",
  ],
  BURNTPEANUT: ["NORMAL"],
  VINIJR: ["NORMAL"],
  POLLO: ["NORMAL"],
  JOHNWICK: ["NORMAL"],
  IRONMOUSE: ["NORMAL"],
  BUSH: [
    "NORMAL",
    "GOLD",
    "CHEATMASTER",
    "LOOTHACKER",
    "BOUNTYHUNTER",
    "TRICKTREAT",
    "QUACK",
  ],
  ADVENTURE: [
    "NORMAL",
    "GOLD",
    "CHEATMASTER",
    "LOOTHACKER",
    "BOUNTYHUNTER",
    "TRICKTREAT",
    "QUACK",
  ],
  "8BIT": [
    "NORMAL",
    "GOLD",
    "CHEATMASTER",
    "LOOTHACKER",
    "BOUNTYHUNTER",
    "TRICKTREAT",
  ],
  JONESY: [
    "NORMAL",
    "GOLD",
    "CHEATMASTER",
    "LOOTHACKER",
    "BOUNTYHUNTER",
    "TRICKTREAT",
    "QUACK",
  ],
  STORMSCOUT: [
    "NORMAL",
    "GOLD",
    "CHEATMASTER",
    "LOOTHACKER",
    "BOUNTYHUNTER",
    "TRICKTREAT",
  ],
  MEGAMAN: ["NORMAL"],
  OVERSHIELD: [
    "NORMAL",
    "GOLD",
    "CHEATMASTER",
    "LOOTHACKER",
    "BOUNTYHUNTER",
    "TRICKTREAT",
  ],
  MORGANA: [
    "NORMAL",
    "GOLD",
    "CHEATMASTER",
    "LOOTHACKER",
    "BOUNTYHUNTER",
    "TRICKTREAT",
  ],
  ONIGIRI: [
    "NORMAL",
    "GOLD",
    "CHEATMASTER",
    "LOOTHACKER",
    "BOUNTYHUNTER",
    "TRICKTREAT",
  ],
  BIRTHDAY: [
    "NORMAL",
    "GOLD",
    "CHEATMASTER",
    "LOOTHACKER",
    "BOUNTYHUNTER",
    "TRICKTREAT",
  ],
  DUMPSTERDIVE: [
    "NORMAL",
    "GOLD",
    "CHEATMASTER",
    "LOOTHACKER",
    "BOUNTYHUNTER",
    "TRICKTREAT",
  ],
  KILLSWITCH: [
    "NORMAL",
    "GOLD",
    "CHEATMASTER",
    "LOOTHACKER",
    "BOUNTYHUNTER",
    "TRICKTREAT",
  ],
  SONIC: [
    "NORMAL",
    "GOLD",
    "CHEATMASTER",
    "LOOTHACKER",
    "BOUNTYHUNTER",
    "TRICKTREAT",
  ],
  TAILS: [
    "NORMAL",
    "GOLD",
    "CHEATMASTER",
    "LOOTHACKER",
    "BOUNTYHUNTER",
    "TRICKTREAT",
  ],
  SHADOW: [
    "NORMAL",
    "GOLD",
    "CHEATMASTER",
    "LOOTHACKER",
    "BOUNTYHUNTER",
    "TRICKTREAT",
  ],
  POND: [
    "NORMAL",
    "GOLD",
    "CHEATMASTER",
    "LOOTHACKER",
    "BOUNTYHUNTER",
    "TRICKTREAT",
  ],
  JACKRABBIT: [
    "NORMAL",
    "GOLD",
    "CHEATMASTER",
    "LOOTHACKER",
    "BOUNTYHUNTER",
    "TRICKTREAT",
  ],
  XRAY: [
    "NORMAL",
    "GOLD",
    "CHEATMASTER",
    "LOOTHACKER",
    "BOUNTYHUNTER",
    "TRICKTREAT",
  ],
  CRASHBANDICOOT: [
    "NORMAL",
    "GOLD",
    "CHEATMASTER",
    "LOOTHACKER",
    "BOUNTYHUNTER",
    "TRICKTREAT",
  ],
  BLINKY: [
    "NORMAL",
    "GOLD",
    "CHEATMASTER",
    "LOOTHACKER",
    "BOUNTYHUNTER",
    "TRICKTREAT",
  ],
  THEDEER: [
    "NORMAL",
    "GOLD",
    "CHEATMASTER",
    "LOOTHACKER",
    "BOUNTYHUNTER",
    "TRICKTREAT",
  ],
  VAMPIRE: [
    "NORMAL",
    "GOLD",
    "CHEATMASTER",
    "LOOTHACKER",
    "BOUNTYHUNTER",
    "TRICKTREAT",
  ],
  CROWN: [
    "NORMAL",
    "GOLD",
    "CHEATMASTER",
    "LOOTHACKER",
    "BOUNTYHUNTER",
    "TRICKTREAT",
  ],
  KLOMBO: [
    "NORMAL",
    "GOLD",
    "CHEATMASTER",
    "LOOTHACKER",
    "BOUNTYHUNTER",
    "TRICKTREAT",
    "QUACK",
  ],
  SPOOKYDASH: [
    "NORMAL",
    "GOLD",
    "CHEATMASTER",
    "LOOTHACKER",
    "BOUNTYHUNTER",
    "TRICKTREAT",
    "QUACK",
  ],
  HONEY: [
    "NORMAL",
    "GOLD",
    "CHEATMASTER",
    "LOOTHACKER",
    "BOUNTYHUNTER",
    "TRICKTREAT",
  ],
  ONEWISHWILLOW: [
    "NORMAL",
    "GOLD",
    "CHEATMASTER",
    "LOOTHACKER",
    "BOUNTYHUNTER",
    "TRICKTREAT",
  ],
  HALFPEELD: ["NORMAL", "CURSED", "FORTUNE", "GOLD"],
  REPETE: ["NORMAL", "CURSED", "FORTUNE", "GOLD"],
  BARRYO_FISH: ["NORMAL", "CURSED", "FORTUNE", "GOLD"],
  EXMARKS: ["NORMAL", "CURSED", "FORTUNE", "GOLD"],
  PLUNDARRGH: ["NORMAL", "CURSED", "FORTUNE", "GOLD"],
  CHESTER: ["NORMAL", "CURSED", "FORTUNE", "GOLD"],
  WAYFINDER: ["NORMAL", "CURSED", "FORTUNE", "GOLD"],
  KELPER: ["NORMAL", "CURSED", "FORTUNE", "GOLD"],
  LILSQIBBLY: ["NORMAL", "CURSED", "FORTUNE", "GOLD"],
  LILFLACKO: ["NORMAL", "CURSED", "FORTUNE", "GOLD"],
  SWEETDREAMS: ["NORMAL"],
  TRANSPONDERSNAIL: ["NORMAL"],
  LILUZIVERTJR: ["NORMAL", "CURSED", "FORTUNE", "GOLD"],
  ZEE: ["NORMAL"],
  MINIMIKU: ["NORMAL", "CURSED", "FORTUNE", "GOLD"],
  SQUIPLASH: ["NORMAL", "CURSED", "FORTUNE", "GOLD"],
  SIROSCAR: ["NORMAL", "CURSED", "FORTUNE", "GOLD"],
  FIN: ["NORMAL", "INFINITE"],
  NOX: ["NORMAL", "INFINITE"],
  STITCHUP: ["NORMAL", "INFINITE"],
  FIXEM: ["NORMAL", "INFINITE"],
  DIRK: ["NORMAL", "INFINITE"],
  MADDIVAL: ["NORMAL", "INFINITE"],
  SPECKS: ["NORMAL", "INFINITE"],
  BURDIE: ["NORMAL", "INFINITE"],
  DURRRY: ["NORMAL", "INFINITE"],
  CAMMO: ["NORMAL", "INFINITE"],
};

const VARIANT_LABEL = {
  NORMAL: "Normal",
  GOLD: "Or",
  GUMMY: "Gélifié",
  GALAXY: "Galaxie",
  GEM: "Gemme",
  HOLOFOIL: "Holographique",
  CUBE: "Cube",
  QUACK: "Coin-coin",
  CHEATMASTER: "Cheat Master",
  LOOTHACKER: "Loot Hacker",
  BOUNTYHUNTER: "Bounty Hunter",
  TRICKTREAT: "Un bonbon ou un sort",
  FORTUNE: "Fortune",
  CURSED: "Maudit",
  INFINITE: "Infini",
};

// Suffixes réels des images (certains diffèrent du nom de variante)
const VARIANT_SUFFIX = {
  NORMAL: "basic",
  GOLD: "gold",
  GUMMY: "candy",
  GALAXY: "galaxy",
  GEM: "gem",
  HOLOFOIL: "holofoil",
  CUBE: "cube",
  QUACK: "quack",
  CHEATMASTER: "cheatmaster",
  LOOTHACKER: "loothacker",
  BOUNTYHUNTER: "bountyhunter",
  TRICKTREAT: "tricktreat",
  FORTUNE: "jeweled",
  CURSED: "cursed",
  INFINITE: "infinite",
};

// Corrections spécifiques (slug+variant → suffixe réel)
const SUFFIX_OVERRIDES = {
  air_HOLOFOIL: "holo",
  ghost_HOLOFOIL: "holo",
  duck_HOLOFOIL: "holo",
  "c7ms/halfpeeld_GOLD": "liquidgold",
  "c7ms/repete_GOLD": "liquidgold",
  "c7ms/barryofish_GOLD": "liquidgold",
  "c7ms/exmarks_GOLD": "liquidgold",
  "c7ms/plundarrgh_GOLD": "liquidgold",
  "c7ms/chester_GOLD": "liquidgold",
  "c7ms/wayfinder_GOLD": "liquidgold",
  "c7ms/kelper_GOLD": "liquidgold",
  "c7ms/lilsquibbly_GOLD": "liquidgold",
  "c7ms/lilflacko_GOLD": "liquidgold",
  "c7ms/liluzivertjr_GOLD": "liquidgold",
  "c7ms/minimiku_GOLD": "liquidgold",
  "c7ms/squiplash_GOLD": "liquidgold",
  "c7ms/siroscarthesecond_GOLD": "liquidgold",
};

function imgUrl(slug, variant, imageUrl) {
  if (imageUrl) return imageUrl;
  if (!slug) return "";
  const key = `${slug}_${variant}`;
  const suffix = SUFFIX_OVERRIDES[key] ?? VARIANT_SUFFIX[variant] ?? "basic";
  return `https://spritelocker.com/sprites/${slug}_${suffix}.webp`;
}

function spriteImage(url, imageClass, placeholderClass, alt, placeholderText) {
  if (!url) {
    const placeholder = document.createElement("div");
    placeholder.className = placeholderClass;
    placeholder.textContent = placeholderText;
    return placeholder;
  }

  const image = document.createElement("img");
  image.className = imageClass;
  image.alt = alt;
  image.loading = "lazy";
  image.src = url;
  image.onerror = function () {
    const placeholder = document.createElement("div");
    placeholder.className = placeholderClass;
    placeholder.textContent = placeholderText;
    this.replaceWith(placeholder);
  };
  return image;
}

// ── État ─────────────────────────────────────────────────────

const STATE_KEY = "esprits-fn-v2";

function normalizeState(raw) {
  // Compatibilite v1: ancien format { "ID::VARIANT": true/false }
  if (raw && typeof raw === "object" && !Array.isArray(raw)) {
    const hasOwned = Object.prototype.hasOwnProperty.call(raw, "owned");
    const hasMastered = Object.prototype.hasOwnProperty.call(raw, "mastered");
    if (hasOwned || hasMastered) {
      const owned =
        raw.owned && typeof raw.owned === "object" ? { ...raw.owned } : {};
      const mastered =
        raw.mastered && typeof raw.mastered === "object"
          ? { ...raw.mastered }
          : {};
      return { owned, mastered };
    }
    return { owned: { ...raw }, mastered: {} };
  }
  return { owned: {}, mastered: {} };
}

function loadState() {
  try {
    return normalizeState(JSON.parse(localStorage.getItem(STATE_KEY)) || {});
  } catch {
    return { owned: {}, mastered: {} };
  }
}

function saveState(state) {
  localStorage.setItem(
    STATE_KEY,
    JSON.stringify({
      owned: state.owned || {},
      mastered: state.mastered || {},
    }),
  );
}

function entryKey(spriteId, variant) {
  return `${spriteId}::${variant}`;
}

// ── UI ───────────────────────────────────────────────────────

let state = loadState();
let activeFilter = "all";
let activeRarity = null;
let allGroupsCollapsed = false;
let activeTab = "all";
const collapsedSeasons = new Set();

const listEl = document.getElementById("sprite-list");
const emptyEl = document.getElementById("empty-msg");
const searchEl = document.getElementById("search");
const progBar = document.getElementById("progress-bar");
const progText = document.getElementById("progress-text");
const ringFill = document.getElementById("ring-fill");
const pctEl = document.getElementById("progress-pct");

// Toast
let toastTimer;
function showToast(msg) {
  let t = document.getElementById("toast");
  if (!t) {
    t = document.createElement("div");
    t.id = "toast";
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 1800);
}

// Calcul progression
function calcProgress() {
  let total = 0,
    owned = 0,
    mastered = 0;
  const chapters = new Map();
  const seasons = new Map();

  for (const sp of SPRITES) {
    const season = sp.season || "Chapitre 7 - Saison 3";
    const [chapter] = season.split(" - ");

    for (const v of VARIANTS_BY_ID[sp.id] || ["NORMAL"]) {
      const k = entryKey(sp.id, v);
      const isOwned = Boolean(state.owned[k]);
      const isMastered = Boolean(state.mastered[k]);
      total++;
      if (isOwned) owned++;
      if (isMastered) mastered++;

      for (const [totals, name] of [
        [chapters, chapter],
        [seasons, season],
      ]) {
        const scope = totals.get(name) || { total: 0, owned: 0 };
        scope.total++;
        if (isOwned) scope.owned++;
        totals.set(name, scope);
      }
    }
  }
  return { total, owned, mastered, chapters, seasons };
}

function updateProgress() {
  const { total, owned, mastered, chapters, seasons } = calcProgress();
  const pct = total ? Math.round((owned / total) * 100) : 0;
  progBar.style.width = pct + "%";
  const chapterSummary = [...chapters]
    .map(([name, counts]) => `${name}: ${counts.owned}/${counts.total}`)
    .join(" • ");
  const seasonSummary = [...seasons]
    .map(([name, counts]) => {
      const label = name.split(" - ").at(-1) || name;
      return `${label}: ${counts.owned}/${counts.total}`;
    })
    .join(" • ");
  progText.textContent = `${owned} / ${total} obtenus | 👑 ${mastered}\n${chapterSummary}\n${seasonSummary}`;
  pctEl.textContent = pct + "%";
  const circ = 2 * Math.PI * 18;
  ringFill.style.strokeDashoffset = circ - (circ * pct) / 100;
}

// Rendu
function render() {
  const query = searchEl.value.trim().toLowerCase();
  listEl.innerHTML = "";
  let shown = 0;
  let lastSeason = null;

  for (const sp of SPRITES) {
    // Filtre rareté
    if (activeRarity && sp.rarity !== activeRarity) continue;

    const variants = VARIANTS_BY_ID[sp.id] || ["NORMAL"];
    const ownedCount = variants.filter(
      (v) => state.owned[entryKey(sp.id, v)],
    ).length;
    const masteredCount = variants.filter(
      (v) => state.mastered[entryKey(sp.id, v)],
    ).length;
    const isFullyOwned = ownedCount === variants.length;

    // Filtre possession
    if (activeFilter === "owned" && ownedCount === 0) continue;
    if (activeFilter === "missing" && isFullyOwned) continue;

    // Filtre recherche
    if (query && !sp.nom.toLowerCase().includes(query)) continue;

    shown++;

    const season = sp.season || "Chapitre 7 - Saison 3";
    if (season !== lastSeason) {
      const seasonHeader = document.createElement("div");
      seasonHeader.className = "season-header";
      seasonHeader.textContent = `${collapsedSeasons.has(season) ? "▸" : "▾"}  ${season}`;
      seasonHeader.addEventListener("click", () => {
        if (collapsedSeasons.has(season)) {
          collapsedSeasons.delete(season);
        } else {
          collapsedSeasons.add(season);
        }
        allGroupsCollapsed =
          collapsedSeasons.size ===
          new Set(
            SPRITES.map((sprite) => sprite.season || "Chapitre 7 - Saison 3"),
          ).size;
        document.getElementById("toggle-all-groups").textContent =
          allGroupsCollapsed ? "Tout agrandir" : "Tout réduire";
        render();
      });
      listEl.appendChild(seasonHeader);
      lastSeason = season;
    }

    // Groupe
    const group = document.createElement("div");
    group.className = "sprite-group";
    if (collapsedSeasons.has(season)) {
      group.hidden = true;
    }
    group.dataset.id = sp.id;

    // En-tête du groupe
    const header = document.createElement("div");
    header.className = "group-header";

    // Avatar (image Normal)
    const avatarUrl = imgUrl(sp.slug, "NORMAL", sp.image);
    const avatarImg = spriteImage(
      avatarUrl,
      "group-avatar",
      "group-avatar-placeholder",
      sp.nom,
      sp.nom.slice(0, 3).toUpperCase(),
    );

    const info = document.createElement("div");
    info.className = "group-info";

    const nameEl = document.createElement("div");
    nameEl.className = "group-name";
    nameEl.textContent = sp.nom;

    const subEl = document.createElement("div");
    subEl.className = "group-sub";
    subEl.textContent = `${ownedCount}/${variants.length} obtenues • 👑 ${masteredCount}`;

    info.append(nameEl, subEl);

    const badge = document.createElement("span");
    badge.className = `rarity-badge rarity-${sp.rarity}`;
    badge.textContent =
      sp.rarity === "Mythic"
        ? "Mythique"
        : sp.rarity === "Legendary"
          ? "Légendaire"
          : sp.rarity === "Epic"
            ? "Épique"
            : "Rare";

    const chevron = document.createElement("span");
    chevron.className = "group-chevron";
    chevron.textContent = "▾";

    header.append(avatarImg, info, badge, chevron);

    // Repli/dépli
    const variantList = document.createElement("div");
    variantList.className = "variant-list";

    // Mémoriser l'état collapsed du groupe
    const collapsedKey = `collapsed_${sp.id}`;
    if (allGroupsCollapsed || sessionStorage.getItem(collapsedKey) === "1") {
      group.classList.add("group-collapsed");
    }

    header.addEventListener("click", () => {
      group.classList.toggle("group-collapsed");
      sessionStorage.setItem(
        collapsedKey,
        group.classList.contains("group-collapsed") ? "1" : "0",
      );
    });

    // Lignes de variantes
    for (const variant of variants) {
      const key = entryKey(sp.id, variant);
      const row = document.createElement("div");
      row.className =
        "variant-row" +
        (state.owned[key] ? " owned" : "") +
        (state.mastered[key] ? " mastered" : "");

      // Mini image
      const vUrl = imgUrl(sp.slug, variant, sp.image);
      const vImg = spriteImage(
        vUrl,
        "variant-icon",
        "variant-icon-placeholder",
        VARIANT_LABEL[variant],
        (VARIANT_LABEL[variant] || "?").slice(0, 2),
      );

      const lbl = document.createElement("span");
      lbl.className = "variant-label";
      lbl.textContent = VARIANT_LABEL[variant] || variant;

      const dot = document.createElement("div");
      dot.className = "variant-dot";

      const crownBtn = document.createElement("button");
      crownBtn.className =
        "variant-crown" + (state.mastered[key] ? " active" : "");
      crownBtn.type = "button";
      crownBtn.title = "Marquer maîtrisé (niveau 5)";
      crownBtn.textContent = "👑";

      row.append(vImg, lbl, dot, crownBtn);

      row.addEventListener("click", () => {
        state.owned[key] = !state.owned[key];
        if (!state.owned[key]) {
          state.mastered[key] = false;
        }
        saveState(state);
        row.classList.toggle("owned", state.owned[key]);
        row.classList.toggle("mastered", state.mastered[key]);
        crownBtn.classList.toggle("active", state.mastered[key]);
        showToast(
          state.owned[key]
            ? `✓ ${sp.nom} ${VARIANT_LABEL[variant]}`
            : `✗ ${sp.nom} ${VARIANT_LABEL[variant]}`,
        );
        // Re-appliquer le filtre actif : re-render complet pour masquer
        // immédiatement les lignes désormais incompatibles avec le filtre.
        render();
      });

      crownBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        state.mastered[key] = !state.mastered[key];
        if (state.mastered[key]) {
          state.owned[key] = true;
        }
        saveState(state);
        showToast(
          state.mastered[key]
            ? `👑 ${sp.nom} ${VARIANT_LABEL[variant]} maîtrisé`
            : `👑 retiré: ${sp.nom} ${VARIANT_LABEL[variant]}`,
        );
        render();
      });

      variantList.appendChild(row);
    }

    group.append(header, variantList);
    listEl.appendChild(group);
  }

  emptyEl.hidden = shown > 0;
  updateProgress();
}

// ── Filtres ──────────────────────────────────────────────────

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    const rarity = btn.dataset.rarity;

    document
      .querySelectorAll(".filter-btn")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    if (filter) {
      activeFilter = filter;
      activeRarity = null;
    } else if (rarity) {
      // Toggle rarity
      if (activeRarity === rarity) {
        activeRarity = null;
        // Revenir au filtre "tous"
        document.querySelector('[data-filter="all"]').classList.add("active");
      } else {
        activeRarity = rarity;
      }
      activeFilter = "all";
    }

    render();
  });
});

searchEl.addEventListener("input", render);

document.getElementById("toggle-all-groups").addEventListener("click", () => {
  allGroupsCollapsed = !allGroupsCollapsed;
  const seasons = new Set(
    SPRITES.map((sprite) => sprite.season || "Chapitre 7 - Saison 3"),
  );
  if (allGroupsCollapsed) {
    seasons.forEach((season) => collapsedSeasons.add(season));
  } else {
    collapsedSeasons.clear();
  }
  document.getElementById("toggle-all-groups").textContent = allGroupsCollapsed
    ? "Tout agrandir"
    : "Tout réduire";
  render();
});

// ── Export ──────────────────────────────────────────────────

document.getElementById("btn-export").addEventListener("click", () => {
  const { total, owned, mastered } = calcProgress();
  const payload = {
    version: 2,
    date: new Date().toISOString(),
    progression: `${owned}/${total}`,
    collection: state.owned,
    mastered: state.mastered,
    crowns: mastered,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `esprits-fortnite-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast("✅ Progression exportée");
});

// ── Import ──────────────────────────────────────────────────

document.getElementById("btn-import").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    try {
      const parsed = JSON.parse(ev.target.result);
      const importedOwned = parsed.collection ?? parsed.owned ?? parsed;
      const importedMastered = parsed.mastered ?? {};
      if (typeof importedOwned !== "object" || Array.isArray(importedOwned))
        throw new Error();
      if (
        typeof importedMastered !== "object" ||
        Array.isArray(importedMastered)
      )
        throw new Error();
      // Valider que les clés correspondent au format attendu
      const validKeys = Object.keys(importedOwned).filter((k) =>
        k.includes("::"),
      );
      if (validKeys.length === 0 && Object.keys(importedOwned).length > 0)
        throw new Error("format invalide");
      state = {
        owned: { ...importedOwned },
        mastered: { ...importedMastered },
      };
      // Un maîtrisé doit toujours être obtenu.
      for (const k of Object.keys(state.mastered)) {
        if (state.mastered[k]) state.owned[k] = true;
      }
      saveState(state);
      render();
      showToast(`✅ ${validKeys.length} entrées importées`);
    } catch {
      showToast("❌ Fichier invalide");
    }
    // Reset l'input pour permettre de réimporter le même fichier
    e.target.value = "";
  };
  reader.readAsText(file);
});

// ── Reset ────────────────────────────────────────────────────

document.getElementById("fab-reset").addEventListener("click", () => {
  if (!confirm("Remettre toute la collection à zéro ?")) return;
  state = { owned: {}, mastered: {} };
  saveState(state);
  render();
  showToast("Collection remise à zéro");
});

// ── Service Worker ───────────────────────────────────────────

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}

// ── Lancement ────────────────────────────────────────────────

render();
