const API_BASE_URL = "https://comealone.app/feed/v1";

// Preluăm lista orașelor disponibile
export async function getCities() {
  try {
    const response = await fetch(
      `${API_BASE_URL}/cities.json`
    );

    if (!response.ok) {
      throw new Error(`Cities API error: ${response.status}`);
    }

    const data = await response.json();

    return data.cities || [];
  } catch (error) {
    console.error("Error fetching cities:", error);
    throw error;
  }
}

// Preluăm evenimentele pentru orașul selectat
export async function getEvents(citySlug = "london") {
  try {
    if (!citySlug) {
      throw new Error("Please select a city.");
    }

    const response = await fetch(
      `${API_BASE_URL}/city/${encodeURIComponent(citySlug)}.json`
    );

    if (!response.ok) {
      throw new Error(`Events API error: ${response.status}`);
    }

    const data = await response.json();

    const events = data.events || [];

    console.log("COMEALONE EVENTS:", events);

    return events.map((event) => ({
      id: event.id,
      title: event.title || "Untitled event",
      description: event.description || "",
      image: event.cover_url || "",
      start: event.start || "",
      end: event.end || "",
      city: event.city || "",
      country: event.country || "",
      venue: event.venue || "",
      category: event.category || "",
      price: event.price || "",
      sourceUrl: event.source_url || "",
      source: "Come Alone",
    }));
  } catch (error) {
    console.error("Error fetching ComeAlone events:", error);
    throw error;
  }
}