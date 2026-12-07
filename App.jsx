import React, { useState, useEffect } from "react";

import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Destinations from "./pages/Destinations";
import DestinationDetails from "./pages/DestinationDetails";
import Packages from "./pages/Packages";
import Favorites from "./pages/Favorites";
import About from "./pages/About";
import Inquiry from "./pages/Inquiry";
import NotFound from "./pages/NotFound";

import "./App.css";

function App() {

  // FAVORITES STATE

  const [favorites, setFavorites] = useState(() => {

    try {
      const savedFavorites = localStorage.getItem("travelGoFavorites");

      return savedFavorites
        ? JSON.parse(savedFavorites).map(String)
        : [];

    } catch (error) {
      console.error("Error loading favorites:", error);
      return [];
    }

  });


  // SAVE FAVORITES

  useEffect(() => {

    try {
      localStorage.setItem(
        "travelGoFavorites",
        JSON.stringify(favorites)
      );
    } catch (error) {
      console.error("Error saving favorites:", error);
    }

  }, [favorites]);


  // ADD / REMOVE FAVORITES

  const toggleFavorite = (id) => {

    const destinationId = String(id);

    setFavorites((previousFavorites) => {

      if (previousFavorites.includes(destinationId)) {

        return previousFavorites.filter(
          (item) => item !== destinationId
        );

      }

      return [...previousFavorites, destinationId];

    });

  };


  // REMOVE FAVORITE

  const removeFavorite = (id) => {

    setFavorites((previousFavorites) =>
      previousFavorites.filter(
        (item) => item !== String(id)
      )
    );

  };


  return (

    <BrowserRouter>

      <Navbar favoritesCount={favorites.length} />

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/destinations"
          element={
            <Destinations
              favorites={favorites}
              toggleFavorite={toggleFavorite}
            />
          }
        />

        <Route
          path="/destinations/:id"
          element={
            <DestinationDetails
              favorites={favorites}
              toggleFavorite={toggleFavorite}
            />
          }
        />

        <Route
          path="/packages"
          element={<Packages />}
        />

        <Route
          path="/favorites"
          element={
            <Favorites
              favorites={favorites}
              toggleFavorite={toggleFavorite}
              removeFavorite={removeFavorite}
            />
          }
        />

        <Route
          path="/about"
          element={<About />}
        />

        <Route
          path="/inquiry"
          element={<Inquiry />}
        />

        <Route
          path="*"
          element={<NotFound />}
        />

      </Routes>

      <footer className="footer">
        <p>
          © 2026 TravelGo | All Rights Reserved
        </p>
      </footer>

    </BrowserRouter>

  );

}

export default App;