import { NextRequest, NextResponse } from "next/server";

const YELP_API_KEY = process.env.YELP_API_KEY;
const YELP_API_URL = "https://api.yelp.com/v3";

export async function GET(request: NextRequest) {
  if (!YELP_API_KEY) {
    return NextResponse.json(
      { error: "Yelp API key not configured", businesses: [] },
      { status: 200 }
    );
  }

  const searchParams = request.nextUrl.searchParams;
  const term = searchParams.get("term") || "";
  const location = searchParams.get("location") || "San Francisco";
  const latitude = searchParams.get("latitude");
  const longitude = searchParams.get("longitude");
  const categories = searchParams.get("categories") || "";
  const limit = searchParams.get("limit") || "20";
  const sort_by = searchParams.get("sort_by") || "best_match";

  try {
    const params = new URLSearchParams({
      term,
      limit,
      sort_by,
    });

    if (latitude && longitude) {
      params.append("latitude", latitude);
      params.append("longitude", longitude);
    } else {
      params.append("location", location);
    }

    if (categories) {
      params.append("categories", categories);
    }

    const response = await fetch(
      `${YELP_API_URL}/businesses/search?${params.toString()}`,
      {
        headers: {
          Authorization: `Bearer ${YELP_API_KEY}`,
          "Content-Type": "application/json",
        },
        next: { revalidate: 3600 },
      }
    );

    if (!response.ok) {
      throw new Error(`Yelp API error: ${response.status}`);
    }

    const data = await response.json();

    const businesses = data.businesses.map((business: YelpBusiness) => ({
      id: business.id,
      name: business.name,
      rating: business.rating,
      reviewCount: business.review_count,
      price: business.price,
      categories: business.categories.map((c: { title: string }) => c.title),
      imageUrl: business.image_url,
      url: business.url,
      coordinates: {
        lat: business.coordinates.latitude,
        lng: business.coordinates.longitude,
      },
      location: {
        address: business.location.display_address.join(", "),
        city: business.location.city,
      },
      phone: business.display_phone,
      isClosed: business.is_closed,
      source: "yelp" as const,
    }));

    return NextResponse.json({ businesses, total: data.total });
  } catch (error) {
    console.error("Yelp API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch from Yelp", businesses: [] },
      { status: 500 }
    );
  }
}

interface YelpBusiness {
  id: string;
  name: string;
  rating: number;
  review_count: number;
  price?: string;
  categories: { alias: string; title: string }[];
  image_url: string;
  url: string;
  coordinates: { latitude: number; longitude: number };
  location: {
    display_address: string[];
    city: string;
  };
  display_phone: string;
  is_closed: boolean;
}
