import { useState } from "react";
import ListingCard from "./components/ListingCard";
import SearchBar from "./components/SearchBar";
import { listings } from "./data/listings";

export default function App() {
  // SEARCH
  const [query, setQuery] = useState("");

  // SORT & FILTERS
  const [sortBy, setSortBy] = useState("price");
  const [onlyFreeCancellation, setOnlyFreeCancellation] = useState(false);
  const [typeFilter, setTypeFilter] = useState("all");

  // ⭐ FAVORITES (THIS IS THE PART YOU ASKED ABOUT)
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : [];
  });

  // Toggle favorite helper
  function toggleFavorite(id) {
    setFavorites((prev) => {
      const next = prev.includes(id)
        ? prev.filter((x) => x !== id)
        : [...prev, id];

      localStorage.setItem("favorites", JSON.stringify(next));
      return next;
    });
  }

  // FILTER + SORT PIPELINE
  const filteredListings = listings
    .filter((x) =>
      (x.name + x.city).toLowerCase().includes(query.toLowerCase())
    )
    .filter((x) => (onlyFreeCancellation ? x.freeCancellation : true))
    .filter((x) => (typeFilter === "all" ? true : x.type === typeFilter))
    .sort((a, b) => {
      if (sortBy === "price") return a.pricePerNight - b.pricePerNight;
      if (sortBy === "rating") return b.rating - a.rating;
      return 0;
    });

  return (
    <div style={{ padding: 24, fontFamily: "system-ui" }}>
      <h1>Mini Booking</h1>

      {/* SEARCH */}
      <SearchBar value={query} onChange={setQuery} />

      {/* CONTROLS */}
      <div
        style={{
          display: "flex",
          gap: 12,
          alignItems: "center",
          marginBottom: 16,
          flexWrap: "wrap",
        }}
      >
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          style={{ padding: 8, borderRadius: 6, border: "1px solid #ccc" }}
        >
          <option value="price">Sort by price (low to high)</option>
          <option value="rating">Sort by rating (high to low)</option>
        </select>

        <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <input
            type="checkbox"
            checked={onlyFreeCancellation}
            onChange={(e) => setOnlyFreeCancellation(e.target.checked)}
          />
          Free cancellation only
        </label>

        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          style={{ padding: 8, borderRadius: 6, border: "1px solid #ccc" }}
        >
          <option value="all">All types</option>
          <option value="Hotel">Hotel</option>
          <option value="Apartment">Apartment</option>
          <option value="Hostel">Hostel</option>
        </select>

        <button
          onClick={() => {
            setQuery("");
            setSortBy("price");
            setOnlyFreeCancellation(false);
            setTypeFilter("all");
          }}
          style={{
            padding: "8px 12px",
            borderRadius: 6,
            border: "1px solid #ccc",
            background: "white",
            cursor: "pointer",
          }}
        >
          Reset
        </button>
      </div>

      {/* RESULTS */}
      {filteredListings.length === 0 ? (
        <p style={{ opacity: 0.8 }}>No results found.</p>
      ) : (
        <div
          style={{
            display: "grid",
            gap: 12,
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          }}
        >
          {filteredListings.map((x) => (
            <ListingCard
              key={x.id}
              listing={x}
              isFavorite={favorites.includes(x.id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  );
}
