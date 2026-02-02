export default function ListingCard({ listing, isFavorite, onToggleFavorite }) {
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
        <button
         onClick={() => onToggleFavorite(listing.id)}
         style={{
          marginTop: 10,
          padding: "8px 10px",
          borderRadius: 8,
          border: "1px solid #ccc",
          background: isFavorite ? "#111" : "white",
          color: isFavorite ? "white" : "black",
          cursor: "pointer",
          width: "100%",
         }}
        >
         {isFavorite ? "★ Saved" : "☆ Save"}
        </button>
      </div>
    );
  }
  