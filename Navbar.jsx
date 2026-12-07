import React from "react";
import { NavLink } from "react-router-dom";

function Navbar() {

    return (

        <nav className="navbar">

            <h2>TravelGo</h2>

            <div>

                <NavLink to="/">Home</NavLink>

                <NavLink to="/destinations">
                    Destinations
                </NavLink>

                <NavLink to="/packages">
                    Packages
                </NavLink>

                <NavLink to="/favorites">
                    Favorites
                </NavLink>

                <NavLink to="/about">
                    About
                </NavLink>

                <NavLink to="/inquiry">
  Inquiry
</NavLink>

            </div>

        </nav>

    );

}

export default Navbar;