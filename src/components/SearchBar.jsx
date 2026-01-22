export default function SearchBar({ value, onChange }) {
    return (
      <input
        type="text"
        placeholder="Search by city or property name"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          width: "100%",
          padding: "10px 12px",
          fontSize: 16,
          borderRadius: 8,
          border: "1px solid #ccc",
          marginBottom: 16,
        }}
      />
    );
  }
  