import React from "react";
import DestinationList from "../components/DestinationList";

// Destination Data
const destinations = [
  {
    id: 1,
    name: "Goa",
    location: "India",
    category: "Beach",
    price: 5000,
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2",
    description: "Enjoy beautiful beaches, sunsets and water sports."
  },
  {
    id: 2,
    name: "Manali",
    location: "Himachal Pradesh",
    category: "Mountain",
    price: 8000,
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23",
    description: "Explore mountains, snow and beautiful valleys."
  },
  {
    id: 3,
    name: "Jaipur",
    location: "Rajasthan",
    category: "Historical",
    price: 6000,
    image: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a",
    description: "Discover royal palaces, forts and historical places."
  }
];

function Destinations({ favorites = [], toggleFavorite = () => {} }) {

  return (
    <DestinationList
      destinations={destinations}
      favorites={favorites}
      toggleFavorite={toggleFavorite}
    />
  );

}

export default Destinations;