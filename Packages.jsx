import React, { useState } from "react";
import PackageCard from "../components/PackageCard";

function Packages() {

  // TOUR PACKAGE DATA

  const tourPackages = [
    {
      id: 1,
      name: "Goa Beach Package",
      destination: "Goa",
      category: "Beach",
      duration: "3 Days / 2 Nights",
      durationDays: 3,
      price: 12000,
      description: "Enjoy beautiful beaches, nightlife and exciting water sports in Goa.",
      highlights: [
        "Baga Beach",
        "Water Sports",
        "Beach Party"
      ],
      includes: [
        "Hotel Accommodation",
        "Breakfast",
        "Local Sightseeing"
      ],
      bestTime: "November to February"
    },

    {
      id: 2,
      name: "Manali Adventure",
      destination: "Manali",
      category: "Adventure",
      duration: "5 Days / 4 Nights",
      durationDays: 5,
      price: 15000,
      description: "Experience snowfall, mountains and exciting adventure activities.",
      highlights: [
        "Solang Valley",
        "Rohtang Pass",
        "Mountain Adventure"
      ],
      includes: [
        "Hotel Accommodation",
        "Breakfast and Dinner",
        "Local Transport"
      ],
      bestTime: "October to June"
    },

    {
      id: 3,
      name: "Kerala Nature Package",
      destination: "Kerala",
      category: "Nature",
      duration: "4 Days / 3 Nights",
      durationDays: 4,
      price: 18000,
      description: "Explore beautiful greenery, backwaters and peaceful hill stations.",
      highlights: [
        "Munnar",
        "Alleppey",
        "Houseboat Experience"
      ],
      includes: [
        "Hotel Accommodation",
        "Breakfast",
        "Houseboat Experience"
      ],
      bestTime: "September to March"
    },

    {
      id: 4,
      name: "Ladakh Explorer",
      destination: "Ladakh",
      category: "Adventure",
      duration: "6 Days / 5 Nights",
      durationDays: 6,
      price: 25000,
      description: "Discover breathtaking mountain landscapes and beautiful lakes.",
      highlights: [
        "Pangong Lake",
        "Nubra Valley",
        "Khardung La"
      ],
      includes: [
        "Hotel Accommodation",
        "Breakfast and Dinner",
        "Local Transport"
      ],
      bestTime: "May to September"
    },

    {
      id: 5,
      name: "Jaipur Royal Tour",
      destination: "Jaipur",
      category: "Historical",
      duration: "2 Days / 1 Night",
      durationDays: 2,
      price: 9000,
      description: "Discover royal palaces, forts and traditional Rajasthani culture.",
      highlights: [
        "Hawa Mahal",
        "Amber Fort",
        "City Palace"
      ],
      includes: [
        "Hotel Accommodation",
        "Breakfast",
        "City Tour"
      ],
      bestTime: "October to March"
    },

    {
      id: 6,
      name: "Udaipur Luxury Tour",
      destination: "Udaipur",
      category: "Luxury",
      duration: "3 Days / 2 Nights",
      durationDays: 3,
      price: 16000,
      description: "Enjoy beautiful lakes, royal architecture and luxury experiences.",
      highlights: [
        "Lake Pichola",
        "City Palace",
        "Fateh Sagar Lake"
      ],
      includes: [
        "Hotel Accommodation",
        "Breakfast",
        "Boat Ride"
      ],
      bestTime: "September to March"
    },

    {
      id: 7,
      name: "Rishikesh Adventure",
      destination: "Rishikesh",
      category: "Adventure",
      duration: "3 Days / 2 Nights",
      durationDays: 3,
      price: 8000,
      description: "Enjoy river rafting, camping and beautiful mountain views.",
      highlights: [
        "River Rafting",
        "Laxman Jhula",
        "Camping"
      ],
      includes: [
        "Camp Stay",
        "Breakfast",
        "Rafting Activity"
      ],
      bestTime: "September to November and March to May"
    },

    {
      id: 8,
      name: "Darjeeling Hill Tour",
      destination: "Darjeeling",
      category: "Hill Station",
      duration: "4 Days / 3 Nights",
      durationDays: 4,
      price: 14000,
      description: "Enjoy tea gardens, beautiful hills and mountain sunrise views.",
      highlights: [
        "Tiger Hill",
        "Tea Gardens",
        "Toy Train"
      ],
      includes: [
        "Hotel Accommodation",
        "Breakfast",
        "Local Sightseeing"
      ],
      bestTime: "March to May and October to November"
    }
  ];

  // FILTER AND SORT STATES

  const [maxPrice, setMaxPrice] = useState("all");

  const [duration, setDuration] = useState("all");

  const [sortPrice, setSortPrice] = useState("default");


  // FILTER PACKAGES

  let filteredPackages = tourPackages.filter((tour) => {

    const priceMatch =
      maxPrice === "all" || tour.price <= Number(maxPrice);

    const durationMatch =
      duration === "all" ||
      (duration === "short" && tour.durationDays <= 3) ||
      (duration === "medium" &&
        tour.durationDays >= 4 &&
        tour.durationDays <= 5) ||
      (duration === "long" && tour.durationDays >= 6);

    return priceMatch && durationMatch;

  });


  // SORT PACKAGES BY PRICE

  if (sortPrice === "low-high") {
    filteredPackages.sort((a, b) => a.price - b.price);
  }

  if (sortPrice === "high-low") {
    filteredPackages.sort((a, b) => b.price - a.price);
  }


  // RESET FILTERS

  const resetFilters = () => {
    setMaxPrice("all");
    setDuration("all");
    setSortPrice("default");
  };


  return (

    <div className="packages-page">

      {/* PAGE HEADING */}

      <section className="packages-hero">

        <h1>Explore Our Tour Packages</h1>

        <p>
          Discover amazing destinations with affordable
          and unforgettable travel experiences.
        </p>

      </section>


      {/* FILTER SECTION */}

      <section className="package-filter">

        <h2>Find Your Perfect Package</h2>

        <div className="filter-container">

          {/* PRICE FILTER */}

          <div className="filter-group">

            <label>Filter by Maximum Price</label>

            <select
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
            >

              <option value="all">All Prices</option>

              <option value="10000">Below ₹10,000</option>

              <option value="15000">Below ₹15,000</option>

              <option value="20000">Below ₹20,000</option>

              <option value="30000">Below ₹30,000</option>

            </select>

          </div>


          {/* DURATION FILTER */}

          <div className="filter-group">

            <label>Filter by Duration</label>

            <select
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
            >

              <option value="all">All Durations</option>

              <option value="short">1–3 Days</option>

              <option value="medium">4–5 Days</option>

              <option value="long">6+ Days</option>

            </select>

          </div>


          {/* SORT BY PRICE */}

          <div className="filter-group">

            <label>Sort by Price</label>

            <select
              value={sortPrice}
              onChange={(e) => setSortPrice(e.target.value)}
            >

              <option value="default">Default</option>

              <option value="low-high">Low to High</option>

              <option value="high-low">High to Low</option>

            </select>

          </div>


          {/* RESET BUTTON */}

          <button
            className="reset-filter-btn"
            onClick={resetFilters}
          >
            Reset Filters
          </button>

        </div>

      </section>


      {/* PACKAGE RESULTS */}

      <section className="package-results">

        <h2>Available Tour Packages</h2>

        <p>
          Showing {filteredPackages.length} of {tourPackages.length} packages
        </p>


        {filteredPackages.length > 0 ? (

          <div className="package-grid">

            {filteredPackages.map((tour) => (

              <PackageCard
                key={tour.id}
                tour={tour}
              />

            ))}

          </div>

        ) : (

          <div className="no-packages">

            <h2>No Packages Found!</h2>

            <p>
              Try changing your price or duration filters.
            </p>

            <button onClick={resetFilters}>
              Show All Packages
            </button>

          </div>

        )}

      </section>

    </div>

  );

}

export default Packages;