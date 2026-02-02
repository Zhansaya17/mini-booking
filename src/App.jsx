import { useMemo, useState } from "react";
import ListingCard from "./components/ListingCard";
import SearchBar from "./components/SearchBar";
import { listings } from "./data/listings";

export default function App() {
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("price");
  const [onlyFreeCancellation, setOnlyFreeCancellation] = useState(false);
  const [typeFilter, setTypeFilter] = useState("all");

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : [];
  });

  function toggleFavorite(id) {
    setFavorites((prev) => {
      const next = prev.includes(id)
        ? prev.filter((x) => x !== id)
        : [...prev, id];

      localStorage.setItem("favorites", JSON.stringify(next));
      return next;
    });
  }

  const filteredListings = useMemo(() => {
    return listings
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
  }, [query, onlyFreeCancellation, typeFilter, sortBy]);

  const savedCount = favorites.length;

  return (
    <div style={{ minHeight: "100vh", background: "#f6f7fb" }}>
      {/* BLUE HEADER */}
      <div
        style={{
          background: "#003580",
          padding: "32px 24px",
          color: "white",
        }}
      >
        <div style={{ maxWidth: 980, margin: "0 auto" }}>
          <h1 style={{ margin: 0, fontSize: 36, letterSpacing: -0.5 }}>
            Mini Booking
          </h1>
          <p style={{ margin: "8px 0 0", opacity: 0.9 }}>
            Search, filter, and save stays — React + JavaScript
          </p>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div style={{ padding: 24 }}>
        <div style={{ maxWidth: 980, margin: "0 auto" }}>
          {/* Controls card */}
          <div
            style={{
              background: "white",
              borderRadius: 16,
              padding: 16,
              boxShadow: "0 8px 24px rgba(17,24,39,0.08)",
              border: "1px solid rgba(17,24,39,0.06)",
              marginTop: -18,
              marginBottom: 14,
            }}
          >
            <SearchBar value={query} onChange={setQuery} />

            <div
              style={{
                display: "flex",
                gap: 12,
                alignItems: "center",
                flexWrap: "wrap",
              }}
            >
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                style={{
                  padding: 10,
                  borderRadius: 10,
                  border: "1px solid #e5e7eb",
                  background: "white",
                }}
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
                style={{
                  padding: 10,
                  borderRadius: 10,
                  border: "1px solid #e5e7eb",
                  background: "white",
                }}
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
                  padding: "10px 12px",
                  borderRadius: 10,
                  border: "1px solid #e5e7eb",
                  background: "white",
                  cursor: "pointer",
                }}
              >
                Reset
              </button>

              <div style={{ marginLeft: "auto", color: "#6b7280", fontSize: 14 }}>
                Results:{" "}
                <b style={{ color: "#111827" }}>{filteredListings.length}</b>
              </div>
            </div>
          </div>

          {/* Saved count line */}
          <div style={{ marginBottom: 12, fontSize: 14, color: "#374151" }}>
            ★ Saved listings: <b>{savedCount}</b>
          </div>

          {/* Results */}
          {filteredListings.length === 0 ? (
            <div
              style={{
                background: "white",
                borderRadius: 16,
                padding: 16,
                border: "1px solid rgba(17,24,39,0.06)",
              }}
            >
              <p style={{ margin: 0, color: "#6b7280" }}>
                No results found. Try different filters.
              </p>
            </div>
          ) : (
            <div
              style={{
                display: "grid",
                gap: 14,
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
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
      </div>
    </div>
  );
}
