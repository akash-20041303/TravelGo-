import React from "react";
import { Link } from "react-router-dom";

function DestinationCard({
    destination,
    favorites = [],
    toggleFavorite
}) {

    // Check favorite status (handles string and number IDs)

    const isFavorite = favorites.some(
        (id) => String(id) === String(destination.id)
    );

    return (

        <div className="destination-card">

            <img
                src={destination.image}
                alt={destination.name}
                className="destination-image"
            />

            <div className="destination-content">

                <h2>{destination.name}</h2>

                <p className="location">
                    📍 {destination.location}
                </p>

                <p>{destination.description}</p>

                <h3>
                    Starting Price: ₹{destination.price}
                </h3>

                <p>
                    Duration: {destination.duration || "Contact for details"}
                </p>

                <Link
                    to={`/destinations/${destination.id}`}
                    className="book-btn"
                >
                    Explore Now
                </Link>

                <Link
                    to={`/destinations/${destination.id}`}
                    className="details-btn"
                >
                    View Details →
                </Link>

                {/* FAVORITES BUTTON */}

                <button
                    type="button"
                    className={`favorite-btn ${isFavorite ? "active" : ""}`}
                    onClick={() => {

                        if (toggleFavorite) {
                            toggleFavorite(destination.id);
                        }

                    }}
                >

                    {isFavorite
                        ? "❤️ Remove Favorite"
                        : "🤍 Add to Favorites"}

                </button>

            </div>

        </div>

    );

}

export default DestinationCard;