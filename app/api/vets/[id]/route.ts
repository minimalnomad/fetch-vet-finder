import { NextRequest, NextResponse } from "next/server";

const GOOGLE_API_KEY = process.env.GOOGLE_MAPS_API_KEY;

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  if (!GOOGLE_API_KEY) {
    return NextResponse.json(
      { error: "Google Maps API key not configured" },
      { status: 500 },
    );
  }

  try {
    const fields = [
      "name",
      "formatted_address",
      "formatted_phone_number",
      "website",
      "rating",
      "user_ratings_total",
      "opening_hours",
      "photos",
      "reviews",
      "geometry",
      "business_status",
    ].join(",");

    const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${id}&fields=${fields}&key=${GOOGLE_API_KEY}`;

    const response = await fetch(url);
    const data = await response.json();

    if (data.status !== "OK") {
      return NextResponse.json(
        { error: `Google API error: ${data.status}` },
        { status: 502 },
      );
    }

    const place = data.result;

    const detail = {
      id,
      name: place.name,
      address: place.formatted_address,
      phone: place.formatted_phone_number,
      website: place.website,
      rating: place.rating,
      totalRatings: place.user_ratings_total,
      location: {
        lat: place.geometry.location.lat,
        lng: place.geometry.location.lng,
      },
      openNow: place.opening_hours?.open_now,
      hours: place.opening_hours?.weekday_text || [],
      photos: (place.photos || [])
        .slice(0, 5)
        .map(
          (p: any) =>
            `https://maps.googleapis.com/maps/api/place/photo?maxwidth=600&photo_reference=${p.photo_reference}&key=${GOOGLE_API_KEY}`,
        ),
      reviews: (place.reviews || []).slice(0, 3).map((r: any) => ({
        author: r.author_name,
        rating: r.rating,
        text: r.text,
        time: r.relative_time_description,
      })),
      businessStatus: place.business_status,
    };

    return NextResponse.json({ detail });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch vet details" },
      { status: 500 },
    );
  }
}
