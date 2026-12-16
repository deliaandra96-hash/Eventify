import React from 'react';
import { useFavorites } from "../context/FavoritesContext";

// Componenta Favorites reprezinta pagina cu evenimentele favorite
function Favorites() {
    const { favorites, removeFavorite } = useFavorites();

    function formatDate(date) {
        if (!date) return "Date not available";

        const parsedDate = new Date(date);
        if (Number.isNaN(parsedDate.getTime())) {
            return "Date not available";
        }
        return parsedDate.toLocaleString();

    }
    return (
        <main className='favorites-page'>
            <h1>My Favorites</h1>
            <p>Here you can find all your favorite events.</p>

            {favorites.length === 0 ? (
                <p>You haven't added any favorite events yet.</p>
            ) : (
                <div className='events-grid'>
                    {favorites.map((event) => (
                        <article className='event-card' key={event.id}>
                            {event.image ? (
                                <img src={event.image} alt={event.title} className='event-image' />
                            ) : (
                                <div className='event-image-placeholder'>
                                    Noimage available
                                </div>
                            )}
                            <div className='event-info'>
                                <h2>{event.title}</h2>
                                <p>
                                    <strong>Location:</strong>
                                    {event.venue || event.city}
                                </p>
                                <p>
                                    <strong>Category:</strong>
                                    {event.category}
                                </p>
                                <p>
                                    <strong>Price:</strong>
                                    {event.price}
                                </p>

                                <button type='button' onClick={() => removeFavorite(event.id)}
                                >
                                    ❤️ Remove from Favorites
                                </button>
                                {event.sourceUrl && (
                                    <a href={event.sourceUrl} target='_blank' rel='noreferrer'
                                    >
                                        Official event page
                                    </a>
                                )}
                            </div>
                        </article>
                    ))}
                </div>
            )
            }
        </main>
    )

}

export default Favorites;