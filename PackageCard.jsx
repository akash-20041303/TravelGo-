import React, { useState } from "react";

function PackageCard({
  tour,
  title,
  duration,
  price,
  description
}) {

  const [showDetails, setShowDetails] = useState(false);

  // Support both old and new component props
  const packageName = tour?.name || title;
  const packageDuration = tour?.duration || duration;
  const packagePrice = tour?.price ?? price;
  const packageDescription = tour?.description || description;

  const highlights = tour?.highlights || [];
  const includes = tour?.includes || [];

  return (
    <div className="package-card">

      <div className="package-content">

        {/* PACKAGE CATEGORY */}

        {tour?.category && (
          <span className="package-badge">
            {tour.category}
          </span>
        )}

        {/* PACKAGE NAME */}

        <h2>{packageName}</h2>

        {/* DESTINATION */}

        {tour?.destination && (
          <p className="package-destination">
            📍 {tour.destination}
          </p>
        )}

        {/* PACKAGE INFORMATION */}

        <div className="package-info">

          <p>
            🗓️ Duration: {packageDuration}
          </p>

          <p>
            💰 Price: ₹
            {Number(packagePrice || 0).toLocaleString("en-IN")}
          </p>

        </div>

        {/* PACKAGE DESCRIPTION */}

        <p>{packageDescription}</p>

        {/* PACKAGE HIGHLIGHTS */}

        {highlights.length > 0 && (
          <>
            <h3>Package Highlights</h3>

            <ul>
              {highlights.slice(0, 3).map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </>
        )}

        {/* EXPANDABLE DETAILS */}

        {showDetails && (

          <div className="package-details">

            <hr />

            <h3>Package Details</h3>

            <p>{packageDescription}</p>

            {highlights.length > 0 && (
              <>
                <h4>All Highlights</h4>

                <ul>
                  {highlights.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </>
            )}

            {includes.length > 0 && (
              <>
                <h4>Included Services</h4>

                <ul>
                  {includes.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </>
            )}

            {tour?.bestTime && (
              <p>
                <strong>Best Time to Visit:</strong>{" "}
                {tour.bestTime}
              </p>
            )}

          </div>

        )}

        {/* BUTTONS */}

        <div className="package-actions">

          <button
            className="book-btn"
            onClick={() => setShowDetails(!showDetails)}
          >
            {showDetails
              ? "Show Less ↑"
              : "Explore Package →"}
          </button>

        </div>

      </div>

    </div>
  );
}

export default PackageCard;