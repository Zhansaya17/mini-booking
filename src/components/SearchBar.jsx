export default function SearchBar({ value, onChange }) {
  return (
    <input
      type="text"
      placeholder="Search by city or property name"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{
        width: "100%",
        padding: "12px 12px",
        fontSize: 16,
        borderRadius: 14,
        border: "1px solid rgba(255,255,255,0.22)",
        background: "rgba(0,0,0,0.18)",
        color: "white",
        marginBottom: 12,
        outline: "none",
      }}
    />
  );
}
