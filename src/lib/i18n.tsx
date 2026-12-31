"use client";
// ============================================================
// i18n FR / AR — dictionnaire central + contexte langue.
// Français par défaut (LTR), arabe en RTL. Choix persisté
// dans localStorage + cookie "talibhome-lang".
// Les données des annonces (titre, description, quartier…)
// restent telles que saisies en base : seules les étiquettes
// d'interface et les libellés de config (ville/type/durée)
// sont traduits.
// ============================================================
import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { TYPES } from "./config";

export type Lang = "fr" | "ar";

const fr = {
  // Header / nav
  nav_home: "Accueil", nav_listings: "Annonces", nav_publish: "Déposer une annonce",
  nav_favorites: "Favoris", nav_account: "Mon compte", nav_login: "Se connecter",
  nav_admin: "Admin", menu: "Menu",
  // Footer
  tagline: "Logement étudiant au Maroc — chambres, studios & colocations",
  footer_cities: "Villes", footer_rent_in: "Location à {city}", footer_links: "Liens",
  footer_all: "Toutes les annonces", footer_contact: "Contact",
  footer_rights: "© 2027 TALIB HOME — Site par BELKOUZ Mohamed · Les annonces d'exemple sont indicatives.",
  // Home
  hero_title_1: "Trouvez ton logement", hero_title_2: "étudiant au Maroc.",
  hero_text: "Chambres, studios et colocations près des universités : Fès (USMBA/FST), Casablanca, Rabat, Marrakech, Agadir, Tanger, Meknès, Oujda. Budget étudiant, wifi, contact WhatsApp direct.",
  stat_listings: "annonces", stat_cities: "villes", stat_direct: "contact direct",
  home_featured: "★ Annonces à la une",
  home_featured_sub: "Sélection TALIB HOME — les meilleurs logements étudiants",
  home_by_city: "Explorer par ville", home_latest: "Dernières annonces", see_all: "Tout voir →",
  home_owner_title: "Vous louez aux étudiants ? كتكري للطلبة؟",
  home_owner_text: "Déposez votre chambre, studio ou colocation gratuitement, vérification puis publication.",
  // Search
  search_city: "Ville", search_all_cities: "Toutes les villes",
  search_type: "Type de bien", search_all_types: "Tous types",
  search_budget: "Budget max (MAD/mois)", search_budget_ph: "ex : 1500",
  search_rooms: "Pièces min.", search_any: "Indifférent", search_rooms_plus: "{n}+ pièces",
  search_btn: "🔎 Rechercher",
  // Card
  per_month: "/mois", featured: "★ À la une", favorite: "Favori",
  card_distance: "🎓 {km} km de l'université", card_bedrooms: "🛏 {n} ch.",
  furnished: "Meublé", wifi: "📶 Wifi", colocation: "👥 Colocation",
  // Annonces
  listings_title: "Logement étudiant",
  listings_count_in: "{n} bien(s) trouvé(s) à {city}",
  listings_count_ma: "{n} bien(s) trouvé(s) au Maroc",
  filter_city: "Ville", filter_all_f: "Toutes", filter_type: "Type", filter_all_m: "Tous",
  filter_budget: "Budget max (MAD)", filter_rooms: "Pièces min.", filter_sort: "Trier par",
  sort_recent: "Plus récentes", sort_price_asc: "Prix croissant",
  sort_price_desc: "Prix décroissant", sort_surface: "Surface",
  listings_empty: "Aucun bien ne correspond. Essayez d'élargir le budget ou la ville.",
  loading: "Chargement…",
  // Detail
  detail_description: "Description", detail_features: "Équipements & services",
  detail_location: "Localisation", detail_morocco: "Maroc",
  detail_at_km: "à {km} km", detail_maps: "Voir sur Google Maps ↗", detail_map_title: "Carte GPS",
  detail_per_month: " / mois", detail_whatsapp: "💬 Contacter sur WhatsApp",
  detail_warning: "Ne payez jamais d'avance sans visiter le bien et signer un contrat de bail.",
  detail_similar: "Biens similaires",
  wa_message: "Salam, je suis intéressé par l'annonce « {title} » ({price}/mois) sur TALIB HOME. Est-elle toujours disponible ?",
  spec_type: "Type", spec_surface: "Surface", spec_rooms: "Pièces", spec_bedrooms: "Chambres",
  spec_bathrooms: "Salles de bain", spec_floor: "Étage", spec_ground: "Rez-de-chaussée / maison",
  spec_furnished: "Meublé", spec_wifi: "Wifi", spec_colocation: "Colocation",
  spec_university: "Université", spec_distance: "Distance université",
  spec_deposit: "Caution", spec_duration: "Durée",
  yes: "Oui", no: "Non", yes_wifi: "Oui 📶", accepted: "Acceptée 👥",
  fav_in: "♥ Dans vos favoris", fav_add: "♡ Ajouter aux favoris",
  // Favoris
  favorites_title: "♥ Mes favoris", favorites_empty: "Aucun favori pour le moment.",
  favorites_see: "Voir les annonces",
  // Publier
  publish_title: "Déposer une annonce",
  publish_intro: "عندك غرفة ولا استوديو للكراء للطلبة؟ عمر هاد الاستمارة وغادي نراجعو الإعلان قبل النشر.",
  f_title: "Titre de l'annonce *", f_title_ph: "ex : Appartement lumineux au Maârif",
  f_city: "Ville *", f_district: "Quartier *", f_type: "Type *",
  f_price: "Loyer (MAD/mois) *", f_surface: "Surface (m²) *", f_rooms: "Pièces",
  f_bedrooms: "Chambres", f_bathrooms: "Salles de bain", f_phone: "Téléphone / WhatsApp",
  f_colocation_ok: "👥 Colocation acceptée", f_university: "Université proche",
  f_distance: "Distance université (km)", f_deposit: "Caution (MAD)", f_duration: "Durée",
  f_gps: "📍 Localisation GPS du logement",
  f_gps_text: "Si vous êtes dans le logement, cliquez pour enregistrer sa position exacte. Sinon, collez les coordonnées depuis Google Maps.",
  f_gps_btn: "📍 Utiliser ma position GPS", f_latitude: "Latitude", f_longitude: "Longitude",
  f_gps_check: "Vérifier sur Google Maps ↗",
  f_features: "Équipements (séparés par des virgules)",
  f_features_ph: "Ascenseur, Balcon, Parking, Climatisation",
  f_description: "Description *", f_send: "Envoyer l'annonce", f_sending: "Envoi…",
  gps_unavailable: "GPS non disponible sur cet appareil.",
  gps_searching: "Recherche de votre position…", gps_saved: "✅ Position GPS enregistrée.",
  gps_refused: "❌ Position refusée. Autorisez la localisation ou saisissez les coordonnées manuellement.",
  publish_ok: "✅ Merci ! Votre annonce est en attente de vérification, elle sera publiée après validation par l'équipe.",
  publish_local: " Annonce gardée localement, réessayez plus tard.",
  server_error: "Erreur serveur.", error_word: "Erreur",
  // Compte
  account_title: "Mon compte",
  account_no_db: "⚠️ Base de données pas encore connectée : ajoutez les clés Supabase (voir README) pour activer les comptes.",
  account_connected: "Connecté en tant que", account_role: "rôle :",
  account_logout: "Se déconnecter", account_google: "Continuer avec Google",
  account_or_email: "— ou par e-mail —", account_email: "E-mail",
  account_password: "Mot de passe", account_signin: "Se connecter",
  account_signup: "Créer un compte", account_no_account: "Pas de compte ? S'inscrire",
  account_have_account: "Déjà un compte ? Se connecter",
  account_created: "✅ Compte créé, vérifiez votre e-mail si demandé.", account_welcome: "✅ Bienvenue !",
  // Admin
  admin_title: "Admin — Annonces ({n})", admin_word: "Admin",
  admin_no_db: "Connectez Supabase Auth + Neon DATABASE_URL (voir README) pour gérer les annonces.",
  admin_forbidden: "⛔ Accès réservé à l'administrateur.",
  admin_load_error: "Chargement impossible.", admin_added: "✅ Annonce ajoutée.",
  admin_updated: "✅ Annonce modifiée.", admin_uploaded: "✅ Image téléversée.",
  admin_upload_error: "❌ Upload : ", admin_confirm_delete: "Supprimer cette annonce ?",
  a_title: "Titre *", a_city: "Ville", a_district: "Quartier", a_type: "Type",
  a_price: "Prix MAD/mois", a_surface: "Surface m²", a_rooms: "Pièces",
  a_bedrooms: "Chambres", a_bathrooms: "SDB", a_latitude: "Latitude GPS",
  a_longitude: "Longitude GPS", a_whatsapp: "WhatsApp", a_status: "Statut",
  status_published: "Publiée", status_pending: "En attente",
  status_published_row: "✅ publiée", status_pending_row: "⏳ en attente",
  a_university: "Université", a_distance: "Distance km", a_deposit: "Caution MAD",
  a_wifi: "Wifi", a_colocation: "Colocation", a_featured: "À la une ★",
  a_features: "Équipements (virgules)", a_description: "Description",
  a_photo: "Photo du bien (upload)", a_save: "Enregistrer", a_add: "Ajouter l'annonce",
  a_cancel: "Annuler", a_publish: "Publier", a_edit: "Modifier", a_delete: "Supprimer",
  admin_empty: "Aucune annonce en base Neon — lancez neon/seed.sql ou ajoutez-en une ci-dessus.",
  admin_per_month: "/mois",
};

const ar: typeof fr = {
  nav_home: "الرئيسية", nav_listings: "الإعلانات", nav_publish: "انشر إعلاناً",
  nav_favorites: "المفضلة", nav_account: "حسابي", nav_login: "تسجيل الدخول",
  nav_admin: "الإدارة", menu: "القائمة",
  tagline: "سكن الطلبة في المغرب — غرف، استوديوهات وسكن مشترك",
  footer_cities: "المدن", footer_rent_in: "الكراء في {city}", footer_links: "روابط",
  footer_all: "جميع الإعلانات", footer_contact: "اتصل بنا",
  footer_rights: "© 2027 TALIB HOME — موقع من إعداد BELKOUZ Mohamed · الإعلانات النموذجية استرشادية.",
  hero_title_1: "اعثر على سكنك", hero_title_2: "الطلابي في المغرب.",
  hero_text: "غرف واستوديوهات وسكن مشترك قرب الجامعات: فاس (USMBA/FST)، الدار البيضاء، الرباط، مراكش، أكادير، طنجة، مكناس، وجدة. ميزانية مناسبة للطلبة، واي فاي، وتواصل مباشر عبر واتساب.",
  stat_listings: "إعلان", stat_cities: "مدينة", stat_direct: "تواصل مباشر",
  home_featured: "★ إعلانات مميزة",
  home_featured_sub: "مختارات TALIB HOME — أفضل السكنات الطلابية",
  home_by_city: "تصفح حسب المدينة", home_latest: "أحدث الإعلانات", see_all: "عرض الكل ←",
  home_owner_title: "هل تكري للطلبة؟",
  home_owner_text: "انشر غرفتك أو استوديوك أو سكنك المشترك مجاناً، نتحقق منه ثم ننشره.",
  search_city: "المدينة", search_all_cities: "جميع المدن",
  search_type: "نوع السكن", search_all_types: "جميع الأنواع",
  search_budget: "الميزانية القصوى (درهم/شهر)", search_budget_ph: "مثال: 1500",
  search_rooms: "الغرف على الأقل", search_any: "بدون تحديد", search_rooms_plus: "{n}+ غرف",
  search_btn: "🔎 ابحث",
  per_month: "/شهر", featured: "★ مميز", favorite: "المفضلة",
  card_distance: "🎓 على بعد {km} كم من الجامعة", card_bedrooms: "🛏 {n} غرف نوم",
  furnished: "مفروش", wifi: "📶 واي فاي", colocation: "👥 سكن مشترك",
  listings_title: "سكن الطلبة",
  listings_count_in: "تم العثور على {n} سكن في {city}",
  listings_count_ma: "تم العثور على {n} سكن في المغرب",
  filter_city: "المدينة", filter_all_f: "الكل", filter_type: "النوع", filter_all_m: "الكل",
  filter_budget: "الميزانية القصوى (درهم)", filter_rooms: "الغرف على الأقل", filter_sort: "الترتيب حسب",
  sort_recent: "الأحدث", sort_price_asc: "الثمن تصاعدياً",
  sort_price_desc: "الثمن تنازلياً", sort_surface: "المساحة",
  listings_empty: "لا يوجد سكن مطابق. جرّب توسيع الميزانية أو تغيير المدينة.",
  loading: "جارٍ التحميل…",
  detail_description: "الوصف", detail_features: "التجهيزات والخدمات",
  detail_location: "الموقع", detail_morocco: "المغرب",
  detail_at_km: "على بعد {km} كم", detail_maps: "عرض على خرائط Google ↗", detail_map_title: "خريطة GPS",
  detail_per_month: " / شهر", detail_whatsapp: "💬 التواصل عبر واتساب",
  detail_warning: "لا تدفع أبداً مسبقاً دون معاينة السكن وتوقيع عقد كراء.",
  detail_similar: "سكنات مشابهة",
  wa_message: "سلام، أنا مهتم بالإعلان « {title} » ({price}/شهر) على TALIB HOME. هل ما زال متوفراً؟",
  spec_type: "النوع", spec_surface: "المساحة", spec_rooms: "الغرف", spec_bedrooms: "غرف النوم",
  spec_bathrooms: "الحمامات", spec_floor: "الطابق", spec_ground: "الطابق الأرضي / منزل",
  spec_furnished: "مفروش", spec_wifi: "واي فاي", spec_colocation: "السكن المشترك",
  spec_university: "الجامعة", spec_distance: "البعد عن الجامعة",
  spec_deposit: "الضمانة", spec_duration: "المدة",
  yes: "نعم", no: "لا", yes_wifi: "نعم 📶", accepted: "مقبول 👥",
  fav_in: "♥ في المفضلة", fav_add: "♡ أضف إلى المفضلة",
  favorites_title: "♥ المفضلة", favorites_empty: "لا توجد عناصر في المفضلة حالياً.",
  favorites_see: "عرض الإعلانات",
  publish_title: "انشر إعلاناً",
  publish_intro: "عندك غرفة ولا استوديو للكراء للطلبة؟ عمر هاد الاستمارة وغادي نراجعو الإعلان قبل النشر.",
  f_title: "عنوان الإعلان *", f_title_ph: "مثال: شقة مشمسة في المعاريف",
  f_city: "المدينة *", f_district: "الحي *", f_type: "النوع *",
  f_price: "الكراء (درهم/شهر) *", f_surface: "المساحة (م²) *", f_rooms: "الغرف",
  f_bedrooms: "غرف النوم", f_bathrooms: "الحمامات", f_phone: "الهاتف / واتساب",
  f_colocation_ok: "👥 السكن المشترك مقبول", f_university: "الجامعة القريبة",
  f_distance: "البعد عن الجامعة (كم)", f_deposit: "الضمانة (درهم)", f_duration: "المدة",
  f_gps: "📍 موقع GPS للسكن",
  f_gps_text: "إذا كنت داخل السكن، انقر لتسجيل موقعه الدقيق. وإلا، الصق الإحداثيات من خرائط Google.",
  f_gps_btn: "📍 استعمال موقعي GPS", f_latitude: "خط العرض", f_longitude: "خط الطول",
  f_gps_check: "التحقق على خرائط Google ↗",
  f_features: "التجهيزات (مفصولة بفواصل)",
  f_features_ph: "مصعد، شرفة، موقف سيارات، مكيف",
  f_description: "الوصف *", f_send: "إرسال الإعلان", f_sending: "جارٍ الإرسال…",
  gps_unavailable: "GPS غير متوفر على هذا الجهاز.",
  gps_searching: "جارٍ البحث عن موقعك…", gps_saved: "✅ تم تسجيل موقع GPS.",
  gps_refused: "❌ تم رفض الموقع. اسمح بتحديد الموقع أو أدخل الإحداثيات يدوياً.",
  publish_ok: "✅ شكراً! إعلانك في انتظار التحقق، وسيُنشر بعد موافقة الفريق.",
  publish_local: " تم حفظ الإعلان محلياً، أعد المحاولة لاحقاً.",
  server_error: "خطأ في الخادم.", error_word: "خطأ",
  account_title: "حسابي",
  account_no_db: "⚠️ قاعدة البيانات غير موصولة بعد: أضف مفاتيح Supabase (انظر README) لتفعيل الحسابات.",
  account_connected: "متصل باسم", account_role: "الدور:",
  account_logout: "تسجيل الخروج", account_google: "المتابعة عبر Google",
  account_or_email: "— أو بالبريد الإلكتروني —", account_email: "البريد الإلكتروني",
  account_password: "كلمة المرور", account_signin: "تسجيل الدخول",
  account_signup: "إنشاء حساب", account_no_account: "ليس لديك حساب؟ سجّل",
  account_have_account: "لديك حساب؟ سجّل الدخول",
  account_created: "✅ تم إنشاء الحساب، تحقق من بريدك الإلكتروني إذا طُلب ذلك.", account_welcome: "✅ مرحباً!",
  admin_title: "الإدارة — الإعلانات ({n})", admin_word: "الإدارة",
  admin_no_db: "اربط Supabase Auth + Neon DATABASE_URL (انظر README) لإدارة الإعلانات.",
  admin_forbidden: "⛔ الدخول مخصص للمدير فقط.",
  admin_load_error: "تعذر التحميل.", admin_added: "✅ تمت إضافة الإعلان.",
  admin_updated: "✅ تم تعديل الإعلان.", admin_uploaded: "✅ تم رفع الصورة.",
  admin_upload_error: "❌ الرفع: ", admin_confirm_delete: "حذف هذا الإعلان؟",
  a_title: "العنوان *", a_city: "المدينة", a_district: "الحي", a_type: "النوع",
  a_price: "الثمن درهم/شهر", a_surface: "المساحة م²", a_rooms: "الغرف",
  a_bedrooms: "غرف النوم", a_bathrooms: "الحمامات", a_latitude: "خط عرض GPS",
  a_longitude: "خط طول GPS", a_whatsapp: "واتساب", a_status: "الحالة",
  status_published: "منشور", status_pending: "في الانتظار",
  status_published_row: "✅ منشور", status_pending_row: "⏳ في الانتظار",
  a_university: "الجامعة", a_distance: "البعد كم", a_deposit: "الضمانة درهم",
  a_wifi: "واي فاي", a_colocation: "سكن مشترك", a_featured: "مميز ★",
  a_features: "التجهيزات (فواصل)", a_description: "الوصف",
  a_photo: "صورة السكن (رفع)", a_save: "حفظ", a_add: "إضافة الإعلان",
  a_cancel: "إلغاء", a_publish: "نشر", a_edit: "تعديل", a_delete: "حذف",
  admin_empty: "لا توجد إعلانات في قاعدة Neon — شغّل neon/seed.sql أو أضف إعلاناً أعلاه.",
  admin_per_month: "/شهر",
};

export type TKey = keyof typeof fr;
const DICTS: Record<Lang, typeof fr> = { fr, ar };

// Noms de villes en arabe (la valeur stockée/filtrée reste le nom français).
export const CITY_AR: Record<string, string> = {
  "Fès": "فاس", "Casablanca": "الدار البيضاء", "Rabat": "الرباط", "Salé": "سلا",
  "Marrakech": "مراكش", "Agadir": "أكادير", "Tanger": "طنجة", "Tétouan": "تطوان",
  "Meknès": "مكناس", "Oujda": "وجدة", "Kénitra": "القنيطرة", "Mohammedia": "المحمدية",
  "El Jadida": "الجديدة", "Settat": "سطات", "Béni Mellal": "بني ملال", "Khouribga": "خريبكة",
  "Safi": "آسفي", "Essaouira": "الصويرة", "Nador": "الناظور", "Al Hoceima": "الحسيمة",
  "Larache": "العرائش", "Errachidia": "الرشيدية", "Midelt": "ميدلت", "Taza": "تازة",
  "Ifrane": "إفران", "Benguerir": "بن جرير", "Aït Melloul": "أيت ملول", "Taroudant": "تارودانت",
  "Ouarzazate": "ورزازات", "Guelmim": "كلميم", "Laâyoune": "العيون", "Dakhla": "الداخلة",
  "Khénifra": "خنيفرة", "Azilal": "أزيلال", "Berrechid": "برشيد",
};

// Durées stockées en français en base -> libellé arabe à l'affichage.
const DURATION_AR: Record<string, string> = {
  "Année universitaire": "السنة الجامعية",
  "Semestre ou année": "فصل أو سنة",
  "Flexible": "مرنة",
};
export const DURATIONS = Object.keys(DURATION_AR);

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "fr", setLang: () => {} });

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("fr");
  useEffect(() => {
    try {
      const saved = localStorage.getItem("talibhome-lang");
      if (saved === "ar" || saved === "fr") setLangState(saved);
    } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);
  const setLang = (l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("talibhome-lang", l); } catch {}
    document.cookie = `talibhome-lang=${l}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
  };
  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>;
}

export function useLang() {
  const { lang, setLang } = useContext(Ctx);
  const t = (key: TKey, vars?: Record<string, string | number>) => {
    let s: string = DICTS[lang][key] ?? fr[key] ?? key;
    if (vars) for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, String(v));
    return s;
  };
  const cityLabel = (c: string) => (lang === "ar" ? CITY_AR[c] ?? c : c);
  const typeLabelL = (value: string) => {
    const ty = TYPES.find((x) => x.value === value);
    if (!ty) return value;
    return lang === "ar" ? ty.labelAr : ty.label;
  };
  const durationLabel = (d: string) => (lang === "ar" ? DURATION_AR[d] ?? d : d);
  const fmtMADL = (n: number) =>
    n.toLocaleString("fr-FR").replace(/ /g, " ") + (lang === "ar" ? " درهم" : " MAD");
  return { lang, setLang, t, cityLabel, typeLabelL, durationLabel, fmtMADL };
}
