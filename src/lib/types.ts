export interface Listing {
  id: string;
  slug: string;
  title: string;
  city: string;
  district: string;
  university: string;
  type: string;
  price_mad: number;
  surface: number;
  rooms: number;
  bedrooms: number;
  bathrooms: number;
  floor: number | null;
  furnished: boolean;
  wifi: boolean;
  colocation: boolean;
  distance_km: number;
  deposit_mad: number;
  duration: string;
  description: string;
  features: string[];
  images: string[];
  contact_phone: string | null;
  status: "published" | "pending";
  featured: boolean;
  created_at: string;
}
