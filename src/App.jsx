import { useState } from "react";
import ListingCard from "./components/ListingCard";
import SearchBar from "./components/SearchBar";
import { listings } from "./data/listings";

export default function App() {
  const [query, setQuery] = useState("");

  const filteredListings = listings.filter((x) =>
    (x.name + x.city).toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div style={{ padding: 24, fontFamily: "system-ui" }}>
      <h1>Mini Booking</h1>

      <SearchBar value={query} onChange={setQuery} />

      <div
        style={{
          display: "grid",
          gap: 12,
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
        }}
      >
        {filteredListings.map((x) => (
          <ListingCard key={x.id} listing={x} />
        ))}
      </div>
    </div>
  );
}
