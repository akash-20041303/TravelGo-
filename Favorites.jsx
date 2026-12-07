import React from "react";

import { Link } from "react-router-dom";

import DestinationCard from "../components/DestinationCard";

import destinations from "../data/destinations.json";

function Favorites({
    favorites = [],
    toggleFavorite,
    removeFavorite
}) {

    // Get saved favorite destinations

    const favoriteDestinations = destinations.filter(
        (destination) =>
            favorites.includes(String(destination.id))
    );


    // Remove favorite destination

    const handleRemoveFavorite = (id) => {

        if (removeFavorite) {
            removeFavorite(String(id));
        } else if (toggleFavorite) {
            toggleFavorite(String(id));
        }

    };


    return (

        <div className="favorites-page">

            {/* PAGE HEADING */}

            <h1>❤️ My Favorite Destinations</h1>

            <p>
                Your saved travel destinations.
                Plan your next unforgettable journey with TravelGo!
            </p>


            {/* FAVORITES AVAILABLE */}

            {favoriteDestinations.length > 0 ? (

                <>

                    <h3 className="favorites-count">

                        You have saved {favoriteDestinations.length} destinations ❤️

                    </h3>


                    <div className="destination-grid">

                        {favoriteDestinations.map((destination) => (

                            <DestinationCard

                                key={destination.id}

                                destination={destination}

                                favorites={favorites}

                                toggleFavorite={handleRemoveFavorite}

                            />

                        ))}

                    </div>

                </>

            ) : (

                /* EMPTY FAVORITES */

                <div className="empty-favorites">

                    <h2>💔 No Favorites Yet!</h2>

                    <p>
                        You haven't added any destinations
                        to your favorites list.
                    </p>

                    <Link
                        to="/destinations"
                        className="explore-btn"
                    >
                        Explore Destinations →
                    </Link>

                </div>

            )}

        </div>

    );

}

export default Favorites;