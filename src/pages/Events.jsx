import React, { useEffect, useState } from "react";
import { getCities, getEvents } from "../services/ComeAloneService";
import { useFavorites } from "../context/FavoritesContext";
import { useCart } from "../context/CartContext";
import { ShoppingCart } from "lucide-react";

function Events() {
    const [cities, setCities] = useState([]);
    const [selectedCity, setSelectedCity] = useState("london");
    const [events, setEvents] = useState([]);
    const { addFavorite, removeFavorite, isFavorite } = useFavorites();
    const { addToCart } = useCart();
    const [loadingCities, setLoadingCities] = useState(true);
    const [loadingEvents, setLoadingEvents] = useState(false);
    const [error, setError] = useState("");

    // Preluăm orașele
    useEffect(() => {
        async function loadCities() {
            try {
                const data = await getCities();
                setCities(data);
            } catch (error) {
                console.error(error);
                setError("Could not load cities.");
            } finally {
                setLoadingCities(false);
            }
        }

        loadCities();
    }, []);

    // Preluăm evenimentele pentru orașul selectat
    useEffect(() => {
        if (!selectedCity) return;

        async function loadEvents() {
            try {
                setLoadingEvents(true);
                setError("");
                setEvents([]);

                const data = await getEvents(selectedCity);
                setEvents(data);
            } catch (error) {
                console.error(error);
                setError("Could not load events.");
            } finally {
                setLoadingEvents(false);
            }
        }

        loadEvents();
    }, [selectedCity]);

    // Formatăm data evenimentului
    function formatDate(date) {
        if (!date) return "Date not available";

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) {
            return "Date not available";
        }

        return parsedDate.toLocaleString();
    }

    return (
        <main className="events-page">
            <h1>Discover Events</h1>
            <p>Find concerts, festivals and events around the world.</p>

            <div className="city-selector">
                <label htmlFor="city-select">Choose a city:</label>

                {loadingCities ? (
                    <p>Loading cities...</p>
                ) : (
                    <select
                        id="city-select"
                        value={selectedCity}
                        onChange={(e) => setSelectedCity(e.target.value)}
                    >
                        {cities.map((city, index) => (
                            <option key={`${city.slug}-${index}`} value={city.slug}>
                                {city.city}, {city.country}
                            </option>
                        ))}
                    </select>
                )}
            </div>

            {loadingEvents && <p>Loading events...</p>}

            {error && <p className="error-message">{error}</p>}

            {!loadingEvents && !error && events.length === 0 && (
                <p>No events found for this city.</p>
            )}

            {!loadingEvents && events.length > 0 && (
                <div className="events-grid">
                    {events.map((event, index) => (
                        <article
                            className="event-card"
                            key={`${event.id}-${index}`}
                        >
                            {event.image ? (
                                <img
                                    src={event.image}
                                    alt={event.title}
                                    className="event-image"
                                    loading="lazy"
                                />
                            ) : (
                                <div className="event-image-placeholder">
                                    No image available
                                </div>
                            )}

                            <div className="event-info">
                                <h2>{event.title}</h2>



                                <p>
                                    <strong>Date:</strong>{" "}
                                    {formatDate(event.start)}
                                </p>

                                <p>
                                    <strong>Location:</strong>{" "}
                                    {event.venue || event.city}
                                </p>

                                <p>
                                    <strong>Category:</strong> {event.category}
                                </p>

                                <p>
                                    <strong>Price:</strong> {event.price}
                                </p>

                                <div className="event-card-actions">
                                    <div className="event-card-links">
                                        <button
                                            type="button"
                                            className="favorite-button"
                                            onClick={() => {
                                                if (isFavorite(event.id)) {
                                                    removeFavorite(event.id);
                                                } else {
                                                    addFavorite(event);
                                                }
                                            }}
                                        >
                                            {isFavorite(event.id)
                                                ? "💗 Remove from Favorites"
                                                : "♡ Add to Favorites"}
                                        </button>

                                        {event.sourceUrl && (
                                            <a
                                                href={event.sourceUrl}
                                                target="_blank"
                                                rel="noreferrer"
                                            >
                                                Official event page
                                            </a>
                                        )}
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => addToCart(event)}
                                        className="add-to-cart-btn"
                                    >
                                        <ShoppingCart size={18} />
                                        Add to cart
                                    </button>
                                </div>




                            </div>
                        </article>
                    ))}
                </div>
            )}

            <p className="events-attribution">
                Events by{" "}
                <a
                    href="https://comealone.app/"
                    target="_blank"
                    rel="noreferrer"
                >
                    Come Alone / Meet & Mint
                </a>
            </p>
        </main>
    );
}

export default Events;