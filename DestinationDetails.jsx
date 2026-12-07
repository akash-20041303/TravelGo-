import React from "react";

import { useParams, Link } from "react-router-dom";

import destinations from "../data/destinations.json";

function DestinationDetails() {

    // Get dynamic ID from URL

    const { id } = useParams();

    // Find destination using ID

    const destination = destinations.find(
        (item) => item.id === Number(id)
    );

    // Handle invalid destination ID

    if (!destination) {

        return (

            <div className="no-results">

                <h2>Destination Not Found!</h2>

                <p>Sorry, this destination does not exist.</p>

                <Link to="/destinations">
                    ← Back to Destinations
                </Link>

            </div>

        );

    }

    return (

        <div className="details-page">

            {/* Destination Image */}

            <img
                src={destination.image}
                alt={destination.name}
                className="details-image"
            />

            {/* Destination Information */}

            <div className="details-content">

                <h1>{destination.name}</h1>

                <h3>📍 {destination.location}</h3>

                <p>{destination.description}</p>

                <hr />

                {/* Category */}

                <p>
                    <strong>Category:</strong> {destination.category}
                </p>

                {/* Region */}

                <p>
                    <strong>Region:</strong> {destination.region || "Not specified"}
                </p>

                <hr />

                {/* Popular Attractions */}

                <h2>Popular Attractions</h2>

                <ul>

                    {destination.attractions?.map((place, index) => (

                        <li key={index}>
                            {place}
                        </li>

                    ))}

                </ul>

                <hr />

                {/* Best Time */}

                <h2>Best Time to Visit</h2>

                <p>
                    {destination.bestTime || "Not specified"}
                </p>

                <hr />

                {/* Estimated Budget */}

                <h2>Estimated Budget</h2>

                <h3>
                    {destination.estimatedBudget || "Not specified"}
                </h3>

                {/* Destination Price */}

                <h2>
                    Estimated Price: ₹
                    {destination.price.toLocaleString("en-IN")}
                </h2>

                <hr />

                {/* Travel Information */}

                <h2>Travel Information</h2>

                <p>
                    {destination.travelInfo || "Travel information not available."}
                </p>

                {/* Duration */}

                <p>
                    <strong>Duration:</strong> {destination.duration}
                </p>

                <hr />

                {/* Explore Packages */}

                <Link to="/packages">

                    <button className="book-btn">
                        Explore Packages
                    </button>

                </Link>

                <br /><br />

                {/* Back to Destinations */}

                <Link
                    to="/destinations"
                    className="back-btn"
                >
                    ← Back to Destinations
                </Link>

            </div>

        </div>

    );

}

export default DestinationDetails;