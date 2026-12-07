import React from "react";

import destinations from "../data/destinations.json";

import DestinationList from "../components/DestinationList";

function Destinations({ favorites = [], toggleFavorite }) {

    return (

        <div className="destinations-page">

            {/* PAGE HEADING */}

            <div className="destinations-header">

                <h1>Explore Our Destinations</h1>

                <p>
                    Discover amazing places around India with TravelGo.
                    Explore beautiful locations and unforgettable experiences.
                </p>

                <div className="destination-stats">
                    <span>
                        🌍 Total Destinations: {destinations.length}
                    </span>

                    <span>
                        ❤️ Your Favorites: {favorites.length}
                    </span>
                </div>

            </div>


            {/* DESTINATION LIST */}

            {destinations.length > 0 ? (

                <DestinationList
                    destinations={destinations}
                    favorites={favorites}
                    toggleFavorite={toggleFavorite}
                />

            ) : (

                <div className="no-destinations">
                    <h2>No Destinations Available</h2>
                    <p>Please check again later.</p>
                </div>

            )}

        </div>

    );

}

export default Destinations;