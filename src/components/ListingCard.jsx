export default function ListingCard({ listing, isFavorite, onToggleFavorite }) {
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.06)",
        borderRadius: 18,
        padding: 14,
        border: "1px solid rgba(255,255,255,0.10)",
        boxShadow: "0 12px 30px rgba(0,0,0,0.25)",
        color: "white",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
        <div style={{ minWidth: 0 }}>
          <h3
            style={{
              margin: 0,
              fontSize: 18,
              lineHeight: 1.2,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
            title={listing.name}
          >
            {listing.name}
          </h3>
          <p style={{ margin: "6px 0 0", color: "rgba(255,255,255,0.75)", fontSize: 14 }}>
            {listing.city} • {listing.type} • ⭐ {listing.rating}
          </p>
        </div>

        <div style={{ textAlign: "right", whiteSpace: "nowrap" }}>
          <div style={{ fontWeight: 800, fontSize: 16 }}>
            €{listing.pricePerNight}
          </div>
          <div style={{ color: "rgba(255,255,255,0.70)", fontSize: 13 }}>
            / night
          </div>
        </div>
      </div>

      <div style={{ marginTop: 10, color: "rgba(255,255,255,0.75)", fontSize: 14 }}>
        {listing.freeCancellation ? "Free cancellation" : "No free cancellation"}
      </div>

      <button
        onClick={() => onToggleFavorite(listing.id)}
        style={{
          marginTop: 12,
          width: "100%",
          padding: "10px 12px",
          borderRadius: 14,
          border: "1px solid rgba(255,255,255,0.18)",
          background: isFavorite ? "rgba(37,99,235,0.95)" : "rgba(255,255,255,0.10)",
          color: "white",
          cursor: "pointer",
          fontWeight: 700,
        }}
      >
        {isFavorite ? "★ Saved" : "☆ Save"}
      </button>
    </div>
  );
}
