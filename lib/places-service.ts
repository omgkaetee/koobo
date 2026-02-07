export interface Place {
  id: string;
  name: string;
  rating?: number;
  reviewCount?: number;
  price?: string;
  priceLevel?: number;
  categories?: string[];
  types?: string[];
  imageUrl?: string | null;
  url?: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  location: {
    address: string;
    city?: string;
  };
  phone?: string;
  isClosed?: boolean;
  openNow?: boolean;
  source: "yelp" | "google" | "local";
}

export async function searchYelp(params: {
  term?: string;
  location?: string;
  latitude?: number;
  longitude?: number;
  categories?: string;
  limit?: number;
}): Promise<Place[]> {
  const searchParams = new URLSearchParams();

  if (params.term) searchParams.append("term", params.term);
  if (params.location) searchParams.append("location", params.location);
  if (params.latitude) searchParams.append("latitude", params.latitude.toString());
  if (params.longitude) searchParams.append("longitude", params.longitude.toString());
  if (params.categories) searchParams.append("categories", params.categories);
  if (params.limit) searchParams.append("limit", params.limit.toString());

  const response = await fetch(`/api/yelp/search?${searchParams.toString()}`);
  const data = await response.json();

  return data.businesses || [];
}

export async function searchGooglePlaces(params: {
  query?: string;
  location?: string;
  radius?: number;
  type?: string;
}): Promise<Place[]> {
  const searchParams = new URLSearchParams();

  if (params.query) searchParams.append("query", params.query);
  if (params.location) searchParams.append("location", params.location);
  if (params.radius) searchParams.append("radius", params.radius.toString());
  if (params.type) searchParams.append("type", params.type);

  const response = await fetch(`/api/google-places/search?${searchParams.toString()}`);
  const data = await response.json();

  return data.places || [];
}

export async function searchAllSources(params: {
  query: string;
  latitude?: number;
  longitude?: number;
  location?: string;
}): Promise<Place[]> {
  const locationStr = params.latitude && params.longitude
    ? `${params.latitude},${params.longitude}`
    : "37.7749,-122.4194";

  const [yelpResults, googleResults] = await Promise.all([
    searchYelp({
      term: params.query,
      location: params.location,
      latitude: params.latitude,
      longitude: params.longitude,
      limit: 10,
    }),
    searchGooglePlaces({
      query: params.query,
      location: locationStr,
      radius: 5000,
    }),
  ]);

  // Merge and dedupe by name similarity
  const allPlaces = [...yelpResults];
  
  for (const googlePlace of googleResults) {
    const isDuplicate = allPlaces.some(
      (p) => p.name.toLowerCase() === googlePlace.name.toLowerCase()
    );
    if (!isDuplicate) {
      allPlaces.push(googlePlace);
    }
  }

  return allPlaces;
}

export function getPriceDisplay(place: Place): string {
  if (place.price) return place.price;
  if (place.priceLevel !== undefined) {
    return "$".repeat(place.priceLevel || 1);
  }
  return "";
}

export function getCategoryDisplay(place: Place): string {
  if (place.categories && place.categories.length > 0) {
    return place.categories.slice(0, 2).join(", ");
  }
  if (place.types && place.types.length > 0) {
    return place.types
      .filter((t) => !["point_of_interest", "establishment"].includes(t))
      .slice(0, 2)
      .map((t) => t.replace(/_/g, " "))
      .join(", ");
  }
  return "";
}
