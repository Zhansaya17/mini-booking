export default function ListingCard({ listing }) {
    return (
      <div
        style={{
          border: "1px solid #ddd",
          borderRadius: 12,
          padding: 12,
        }}
      >
        <h3 style={{ margin: 0 }}>{listing.name}</h3>
  
        <p style={{ margin: "6px 0", opacity: 0.8 }}>
          {listing.city} • {listing.type} • ⭐ {listing.rating}
        </p>
  
        <p style={{ margin: "6px 0" }}>
          €{listing.pricePerNight} / night
        </p>
  
        <p style={{ margin: "6px 0", fontSize: 14, opacity: 0.8 }}>
          {listing.freeCancellation ? "Free cancellation" : "No free cancellation"}
        </p>
      </div>
    );
  }
  