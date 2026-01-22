import ListingCard from "./components/ListingCard";
import { listings } from "./data/listings";

export default function App() {
  return (
    <div style={{ padding: 24, fontFamily: "system-ui" }}>
      <h1 style={{ marginTop: 0 }}>Mini Booking</h1>
      <p style={{ marginTop: 0, opacity: 0.8 }}>
        Browse stays and filter later.
      </p>

      <div
        style={{
          display: "grid",
          gap: 12,
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          marginTop: 16,
        }}
      >
        {listings.map((x) => (
          <ListingCard key={x.id} listing={x} />
        ))}
      </div>
    </div>
  );
}
