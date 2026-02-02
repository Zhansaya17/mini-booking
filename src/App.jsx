import { useMemo, useState } from "react";
import ListingCard from "./components/ListingCard";
import SearchBar from "./components/SearchBar";
import { listings } from "./data/listings";

export default function App() {
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("price");
  const [onlyFreeCancellation, setOnlyFreeCancellation] = useState(false);
  const [typeFilter, setTypeFilter] = useState("all");
  const [showSavedOnly, setShowSavedOnly] = useState(false);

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

  const savedSet = useMemo(() => new Set(favorites), [favorites]);

  const filteredListings = useMemo(() => {
    const base = listings
      .filter((x) =>
        (x.name + x.city).toLowerCase().includes(query.toLowerCase())
      )
      .filter((x) => (onlyFreeCancellation ? x.freeCancellation : true))
      .filter((x) => (typeFilter === "all" ? true : x.type === typeFilter));

    const withSaved = showSavedOnly ? base.filter((x) => savedSet.has(x.id)) : base;

    return withSaved.sort((a, b) => {
      if (sortBy === "price") return a.pricePerNight - b.pricePerNight;
      if (sortBy === "rating") return b.rating - a.rating;
      return 0;
    });
  }, [query, onlyFreeCancellation, typeFilter, sortBy, showSavedOnly, savedSet]);

  const resultsCount = filteredListings.length;
  const savedCount = favorites.length;

  const Chip = ({ label, value }) => (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "8px 12px",
        borderRadius: 999,
        background: "rgba(255,255,255,0.14)",
        border: "1px solid rgba(255,255,255,0.22)",
        color: "white",
        fontSize: 14,
        backdropFilter: "blur(6px)",
        WebkitBackdropFilter: "blur(6px)",
      }}
    >
      <span style={{ opacity: 0.9 }}>{label}</span>
      <b style={{ fontSize: 15 }}>{value}</b>
    </div>
  );

  return (
    <div style={{ minHeight: "100vh", background: "#0b1020" }}>
      {/* HERO */}
      <div
        style={{
          background:
            "radial-gradient(1200px 600px at 20% 0%, rgba(37,99,235,0.95), rgba(16,185,129,0.20), rgba(11,16,32,1))",
          padding: "44px 24px 22px",
          color: "white",
        }}
      >
        <div style={{ maxWidth: 1040, margin: "0 auto" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: 16,
              flexWrap: "wrap",
            }}
          >
            <div>
              <h1 style={{ margin: 0, fontSize: 40, letterSpacing: -0.6 }}>
                Mini Booking
              </h1>
              <p style={{ margin: "8px 0 0", opacity: 0.9 }}>
                Find stays fast — search, filter, sort, and save favorites.
              </p>
            </div>

            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <Chip label="Results" value={resultsCount} />
              <Chip label="Saved" value={savedCount} />
            </div>
          </div>

          {/* Controls panel */}
          <div
            style={{
              marginTop: 18,
              background: "rgba(255,255,255,0.10)",
              border: "1px solid rgba(255,255,255,0.18)",
              borderRadius: 18,
              padding: 14,
              backdropFilter: "blur(10px)",
              WebkitBackdropFilter: "blur(10px)",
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
                  borderRadius: 12,
                  border: "1px solid rgba(255,255,255,0.25)",
                  background: "rgba(0,0,0,0.18)",
                  color: "white",
                }}
              >
                <option value="price">Sort: price ↑</option>
                <option value="rating">Sort: rating ↓</option>
              </select>

              <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <input
                  type="checkbox"
                  checked={onlyFreeCancellation}
                  onChange={(e) => setOnlyFreeCancellation(e.target.checked)}
                />
                Free cancellation
              </label>

              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                style={{
                  padding: 10,
                  borderRadius: 12,
                  border: "1px solid rgba(255,255,255,0.25)",
                  background: "rgba(0,0,0,0.18)",
                  color: "white",
                }}
              >
                <option value="all">Type: all</option>
                <option value="Hotel">Hotel</option>
                <option value="Apartment">Apartment</option>
                <option value="Hostel">Hostel</option>
              </select>

              <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <input
                  type="checkbox"
                  checked={showSavedOnly}
                  onChange={(e) => setShowSavedOnly(e.target.checked)}
                />
                Show saved only
              </label>

              <button
                onClick={() => {
                  setQuery("");
                  setSortBy("price");
                  setOnlyFreeCancellation(false);
                  setTypeFilter("all");
                  setShowSavedOnly(false);
                }}
                style={{
                  padding: "10px 12px",
                  borderRadius: 12,
                  border: "1px solid rgba(255,255,255,0.25)",
                  background: "rgba(0,0,0,0.18)",
                  color: "white",
                  cursor: "pointer",
                }}
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div style={{ padding: 24 }}>
        <div style={{ maxWidth: 1040, margin: "0 auto" }}>
          {filteredListings.length === 0 ? (
            <div
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.10)",
                borderRadius: 18,
                padding: 16,
                color: "rgba(255,255,255,0.80)",
              }}
            >
              No results found. Try different filters or turn off “Show saved only”.
            </div>
          ) : (
            <div
              style={{
                display: "grid",
                gap: 14,
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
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
