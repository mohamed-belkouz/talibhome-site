// ============================================================
// CONFIGURATION CENTRALE DE LA MARQUE — badal ghir hna.
// Nom provisoire en attendant le choix de Belkouz.
// ============================================================
export const BRAND = {
  name: "TALIB HOME",
  nameAr: "طالب هوم",
  tagline: "Logement étudiant au Maroc — chambres, studios & colocations",
  taglineAr: "سكن الطلبة في المغرب — غرف، استوديوهات وسكن مشترك",
  // ⚠️ À REMPLACER par le vrai numéro WhatsApp (format international sans +)
  whatsapp: "212766981972",
  email: "",
  city: "Maroc",
};
export const SITE_URL = "https://talibhome-site.vercel.app"; // à ajuster après déploiement
export const CITIES = ["Fès", "Casablanca", "Rabat", "Marrakech", "Agadir", "Tanger", "Meknès", "Oujda", "Salé", "Kénitra", "Nador", "Laâyoune"];
export const UNIVERSITIES: Record<string, string> = {
  "Fès": "USMBA — FST, FS, FLSH, ENSA",
  "Casablanca": "Université Hassan II — FS, FST Mohammedia, ENSAM",
  "Rabat": "Université Mohammed V — FS, ENSIAS, FLSH",
  "Marrakech": "Université Cadi Ayyad — FST, FS Semlalia",
  "Agadir": "Université Ibn Zohr — FS, FLSH, ENSA",
  "Tanger": "Université Abdelmalek Essaâdi — FST, FS Tétouan",
  "Meknès": "Université Moulay Ismaïl — FS, FST Errachidia",
  "Oujda": "Université Mohammed Premier — FS, FLSH, ENSA",
};
export const TYPES = [
  { value: "chambre", label: "Chambre" },
  { value: "studio", label: "Studio" },
  { value: "colocation", label: "Appartement colocation" },
  { value: "appartement", label: "Appartement" },
  { value: "maison", label: "Maison" },
];
export const typeLabel = (t: string) => TYPES.find((x) => x.value === t)?.label ?? t;
export const fmtMAD = (n: number) => n.toLocaleString("fr-FR").replace(/ /g, " ") + " MAD";
