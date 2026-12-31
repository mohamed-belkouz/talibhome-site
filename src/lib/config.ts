// ============================================================
// CONFIGURATION CENTRALE DE LA MARQUE — badal ghir hna.
// Nom provisoire en attendant le choix de Belkouz.
// ============================================================
export const BRAND = {
  name: "TALIB HOME",
  tagline: "Logement étudiant au Maroc — chambres, studios & colocations",
  taglineAr: "سكن الطلبة في المغرب — غرف، استوديوهات وسكن مشترك",
  // ⚠️ À REMPLACER par le vrai numéro WhatsApp (format international sans +)
  whatsapp: "212766981972",
  email: "",
  city: "Maroc",
};
export const SITE_URL = "https://talibhome-site.vercel.app"; // à ajuster après déploiement
export const CITIES = ["Fès", "Casablanca", "Rabat", "Salé", "Marrakech", "Agadir", "Tanger", "Tétouan", "Meknès", "Oujda", "Kénitra", "Mohammedia", "El Jadida", "Settat", "Béni Mellal", "Khouribga", "Safi", "Essaouira", "Nador", "Al Hoceima", "Larache", "Errachidia", "Midelt", "Taza", "Ifrane", "Benguerir", "Aït Melloul", "Taroudant", "Ouarzazate", "Guelmim", "Laâyoune", "Dakhla", "Khénifra", "Azilal", "Berrechid"];
export const UNIVERSITIES: Record<string, string> = {
  "Fès": "USMBA — FST, FS, FLSH, ENSA, ENCG",
  "Casablanca": "Université Hassan II — FS, FLSH, ENCG, ENSAM",
  "Rabat": "Université Mohammed V — FS, ENSIAS, FLSH, ENCG",
  "Salé": "Université Mohammed V — EST Salé",
  "Marrakech": "Université Cadi Ayyad — FST, FS Semlalia, ENCG",
  "Agadir": "Université Ibn Zohr — FS, FLSH, ENSA, ENCG",
  "Tanger": "Université Abdelmalek Essaâdi — FST, ENCG, ENSA",
  "Tétouan": "Université Abdelmalek Essaâdi — FS, FLSH, ENS",
  "Meknès": "Université Moulay Ismaïl — FS, FLSH, ENSA, ENCG",
  "Oujda": "Université Mohammed Premier — FS, FLSH, ENSA, ENCG",
  "Kénitra": "Université Ibn Tofail — FS, FLSH, ENSA, ENCG",
  "Mohammedia": "Université Hassan II — FST, ENSET",
  "El Jadida": "Université Chouaïb Doukkali — FS, FLSH, ENSA, ENCG",
  "Settat": "Université Hassan Ier — FST, FS, ENCG",
  "Béni Mellal": "Université Sultan Moulay Slimane — FST, FLSH, ENSA",
  "Khouribga": "Université Sultan Moulay Slimane — FP, ENSA",
  "Safi": "Université Cadi Ayyad — FP, EST, ENSA",
  "Essaouira": "Université Cadi Ayyad — EST",
  "Nador": "Université Mohammed Premier — FP Nador",
  "Al Hoceima": "Université Abdelmalek Essaâdi — FP Al Hoceima",
  "Larache": "Université Abdelmalek Essaâdi — FP Larache",
  "Errachidia": "Université Moulay Ismaïl — FST Errachidia",
  "Midelt": "Université Moulay Ismaïl — EST Midelt",
  "Taza": "USMBA — FP Taza",
  "Ifrane": "Université Al Akhawayn",
  "Benguerir": "Université Mohammed VI Polytechnique (UM6P)",
  "Aït Melloul": "Université Ibn Zohr — FP Aït Melloul",
  "Taroudant": "Université Ibn Zohr — FP Taroudant",
  "Ouarzazate": "Université Ibn Zohr — FP Ouarzazate",
  "Guelmim": "Université Ibn Zohr — EST Guelmim",
  "Laâyoune": "Université Ibn Zohr — EST Laâyoune",
  "Dakhla": "Université Ibn Zohr — ENCG Dakhla",
  "Khénifra": "Université Sultan Moulay Slimane — EST Khénifra",
  "Azilal": "Université Sultan Moulay Slimane — EST Azilal",
  "Berrechid": "Université Hassan Ier — ENSA Berrechid",
};
export const TYPES = [
  { value: "chambre", label: "Chambre", labelAr: "غرفة" },
  { value: "studio", label: "Studio", labelAr: "استوديو" },
  { value: "colocation", label: "Appartement colocation", labelAr: "شقة سكن مشترك" },
  { value: "appartement", label: "Appartement", labelAr: "شقة" },
  { value: "maison", label: "Maison", labelAr: "منزل" },
];
export const typeLabel = (t: string) => TYPES.find((x) => x.value === t)?.label ?? t;
export const fmtMAD = (n: number) => n.toLocaleString("fr-FR").replace(/ /g, " ") + " MAD";

export const citySlug = (c: string) => c.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const cityFromSlug = (slug: string) => CITIES.find((c) => citySlug(c) === slug) ?? null;
