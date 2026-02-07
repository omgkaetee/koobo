import { NextRequest, NextResponse } from "next/server";

const GOOGLE_API_KEY = process.env.GOOGLE_PLACES_API_KEY;
const GOOGLE_PLACES_URL = "https://maps.googleapis.com/maps/api/place";

export async function GET(request: NextRequest) {
  if (!GOOGLE_API_KEY) {
    return NextResponse.json(
      { error: "Google Places API key not configured", places: [] },
      { status: 200 }
    );
  }

  const searchParams = request.nextUrl.searchParams;
  const query = searchParams.get("query") || "";
  const location = searchParams.get("location") || "37.7749,-122.4194";
  const radius = searchParams.get("radius") || "5000";
  const type = searchParams.get("type") || "";

  try {
    const params = new URLSearchParams({
      query,
      location,
      radius,
      key: GOOGLE_API_KEY,
    });

    if (type) {
      params.append("type", type);
    }

    const response = await fetch(
      `${GOOGLE_PLACES_URL}/textsearch/json?${params.toString()}`,
      { next: { revalidate: 3600 } }
    );

    if (!response.ok) {
      throw new Error(`Google Places API error: ${response.status}`);
    }

    const data = await response.json();

    if (data.status !== "OK" && data.status !== "ZERO_RESULTS") {
      throw new Error(`Google Places API status: ${data.status}`);
    }

    const places = (data.results || []).map((place: GooglePlace) => ({
      id: place.place_id,
      name: place.name,
      rating: place.rating,
      reviewCount: place.user_ratings_total,
      priceLevel: place.price_level,
      types: place.types,
      imageUrl: place.photos?.[0]
        ? `${GOOGLE_PLACES_URL}/photo?maxwidth=400&photoreference=${place.photos[0].photo_reference}&key=${GOOGLE_API_KEY}`
        : null,
      coordinates: {
        lat: place.geometry.location.lat,
        lng: place.geometry.location.lng,
      },
      location: {
        address: place.formatted_address,
      },
      openNow: place.opening_hours?.open_now,
      source: "google" as const,
    }));

    return NextResponse.json({ places });
  } catch (error) {
    console.error("Google Places API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch from Google Places", places: [] },
      { status: 500 }
    );
  }
}

interface GooglePlace {
  place_id: string;
  name: string;
  rating?: number;
  user_ratings_total?: number;
  price_level?: number;
  types: string[];
  photos?: { photo_reference: string }[];
  geometry: {
    location: { lat: number; lng: number };
  };
  formatted_address: string;
  opening_hours?: { open_now: boolean };
}
