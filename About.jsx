import React from "react";

function About() {

    return (

        <section className="about-page">

            <h1>About TravelGo</h1>

            <p>
                Welcome to TravelGo, your trusted travel
                and tourism portal.
            </p>

            <p>
                Our mission is to help travelers discover
                beautiful destinations, explore exciting
                tour packages and enjoy memorable journeys.
            </p>

            <h2>Why Choose TravelGo?</h2>

            <div className="about-grid">

                <div>
                    <h3>🌍 Best Destinations</h3>
                    <p>Explore beautiful places across India.</p>
                </div>

                <div>
                    <h3>💰 Affordable Packages</h3>
                    <p>Travel with budget-friendly packages.</p>
                </div>

                <div>
                    <h3>🤝 Customer Support</h3>
                    <p>We help you plan your travel journey.</p>
                </div>

            </div>

        </section>

    );

}

export default About;