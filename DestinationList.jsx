import React from "react";

import DestinationCard from "./DestinationCard";

function DestinationList({
    destinations = [],
    favorites = [],
    toggleFavorite
}) {

    // Handle empty destination list

    if (destinations.length === 0) {

        return (

            <div className="no-results">

                <h2>No Destinations Found!</h2>

                <p>Sorry, no destinations are available.</p>

            </div>

        );

    }

    return (

        <div className="destination-grid">

            {destinations.map((destination) => (

                <DestinationCard

                    key={destination.id}

                    destination={destination}

                    favorites={favorites}

                    toggleFavorite={toggleFavorite}

                />

            ))}

        </div>

    );

}

export default DestinationList;