import React from "react";
import { Link } from "react-router-dom";

import destinations from "../data/destinations.json";
import PackageCard from "../components/PackageCard";

function Home() {

  // Featured destinations
  const featuredDestinations = destinations.slice(0, 3);

  // Popular travel packages
  const packages = [
    {
      id: 1,
      title: "Goa Beach Package",
      duration: "3 Days / 2 Nights",
      price: "12,000",
      description: "Enjoy beautiful beaches, nightlife and water sports.",
      image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2"
    },
    {
      id: 2,
      title: "Manali Adventure",
      duration: "5 Days / 4 Nights",
      price: "15,000",
      description: "Explore mountains, snowfall and adventure activities.",
      image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23"
    },
    {
      id: 3,
      title: "Kerala Nature Package",
      duration: "4 Days / 3 Nights",
      price: "18,000",
      description: "Experience greenery, houseboats and beautiful backwaters.",
      image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944"
    }
  ];

  // Categories
  const categories = [
    { icon: "🏖️", name: "Beaches", description: "Relax near beautiful beaches" },
    { icon: "🏔️", name: "Mountains", description: "Explore amazing mountains" },
    { icon: "🏰", name: "Historical", description: "Discover India's heritage" },
    { icon: "🌿", name: "Nature", description: "Enjoy peaceful nature" }
  ];

  return (

    <div className="home-page">

      {/* HERO SECTION */}

      <section className="home-hero">

        <div className="hero-overlay">

          <span className="hero-tag">
            ✈️ YOUR JOURNEY STARTS HERE
          </span>

          <h1>
            Explore The World,
            <br />
            Create Beautiful Memories
          </h1>

          <p>
            Discover amazing destinations, explore exciting
            travel packages and experience unforgettable journeys
            with TravelGo.
          </p>

          <div className="hero-buttons">

            <Link to="/destinations" className="hero-primary-btn">
              Explore Destinations →
            </Link>

            <Link to="/packages" className="hero-secondary-btn">
              View Packages
            </Link>

          </div>

        </div>

      </section>


      {/* WELCOME SECTION */}

      <section className="home-content">

        <h2>Welcome to TravelGo</h2>

        <p>
          Your perfect travel partner. Explore beautiful
          destinations, discover exciting packages and
          plan your next adventure with us.
        </p>

        <Link to="/packages">
          <button className="book-btn">
            View Packages
          </button>
        </Link>

      </section>


      {/* DASHBOARD SUMMARY */}

      <section className="dashboard-section">

        <h2>Travel Dashboard</h2>

        <p>Explore your travel opportunities with TravelGo.</p>

        <div className="dashboard-grid">

          <div className="dashboard-card">
            <div className="dashboard-icon">🌍</div>
            <h3>{destinations.length}</h3>
            <p>Total Destinations</p>
          </div>

          <div className="dashboard-card">
            <div className="dashboard-icon">🎒</div>
            <h3>{packages.length}</h3>
            <p>Available Packages</p>
          </div>

          <div className="dashboard-card">
            <div className="dashboard-icon">❤️</div>
            <h3>Favorites</h3>
            <p>Save Your Dream Places</p>
            <Link to="/favorites">View Favorites →</Link>
          </div>

          <div className="dashboard-card">
            <div className="dashboard-icon">📞</div>
            <h3>Contact</h3>
            <p>Plan Your Next Trip</p>
            <Link to="/inquiry">Contact Us →</Link>
          </div>

        </div>

      </section>


      {/* FEATURED DESTINATIONS */}

      <section className="featured-section">

        <div className="section-heading">

          <div>
            <span>EXPLORE INDIA</span>
            <h2>Featured Destinations</h2>
            <p>Discover beautiful places for your next adventure.</p>
          </div>

          <Link to="/destinations" className="view-all-btn">
            View All →
          </Link>

        </div>

        <div className="featured-grid">

          {featuredDestinations.map((destination) => (

            <div className="featured-card" key={destination.id}>

              <img
                src={destination.image}
                alt={destination.name}
              />

              <div className="featured-info">

                <h3>{destination.name}</h3>

                <p>📍 {destination.location}</p>

                <h4>Starting ₹{destination.price}</h4>

                <Link to={`/destinations/${destination.id}`}>
                  Explore Now →
                </Link>

              </div>

            </div>

          ))}

        </div>

      </section>


      {/* CATEGORY SECTION */}

      <section className="category-section">

        <span>TRAVEL YOUR WAY</span>

        <h2>Explore By Category</h2>

        <p>Find your perfect travel experience.</p>

        <div className="category-grid">

          {categories.map((category, index) => (

            <div className="category-card" key={index}>

              <div className="category-icon">
                {category.icon}
              </div>

              <h3>{category.name}</h3>

              <p>{category.description}</p>

              <Link to="/destinations">
                Explore →
              </Link>

            </div>

          ))}

        </div>

      </section>


      {/* POPULAR PACKAGES */}

      <section className="popular-packages">

        <div className="section-heading">

          <div>
            <span>BEST TRAVEL DEALS</span>
            <h2>Popular Tour Packages</h2>
            <p>Choose your perfect holiday package.</p>
          </div>

          <Link to="/packages" className="view-all-btn">
            View All →
          </Link>

        </div>

        <div className="package-grid">

          {packages.map((item) => (

            <PackageCard
              key={item.id}
              title={item.title}
              duration={item.duration}
              price={item.price}
              description={item.description}
            />

          ))}

        </div>

      </section>


      {/* PROMOTIONAL SECTION */}

      <section className="travel-promo">

        <div>

          <span>🌴 SPECIAL TRAVEL OFFER</span>

          <h2>
            Your Dream Vacation
            <br />
            Is Just One Click Away!
          </h2>

          <p>
            Start planning your next adventure today.
            Discover new places and create memories that last forever.
          </p>

          <Link to="/inquiry">
            Contact Us →
          </Link>

        </div>

      </section>


      {/* QUICK NAVIGATION */}

      <section className="quick-navigation">

        <h2>Start Your Journey</h2>

        <div className="quick-links">

          <Link to="/destinations">🌍 Destinations</Link>

          <Link to="/packages">🎒 Packages</Link>

          <Link to="/favorites">❤️ Favorites</Link>

          <Link to="/about">ℹ️ About Us</Link>

          <Link to="/contact">📞 Contact Us</Link>

        </div>

      </section>

    </div>

  );

}

export default Home;