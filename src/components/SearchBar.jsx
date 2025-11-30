import { useState } from "react";

export default function SearchBar({ setCity }) {
  const [value, setValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!value.trim()) return;       // ignore empty input
    setCity(value.trim());           // send city to parent
    setValue("");                    // clear input box
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input
        type="text"
        className="search-input"
        placeholder="Search city..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
        style={{
          padding: "8px",
          fontSize: "16px",
          width: "200px",
          marginRight: "10px"
        }}
      />
      <button
        className="btn"
        type="submit"
        style={{
          padding: "8px 12px",
          fontSize: "16px",
          cursor: "pointer"
        }}
      >
        Search
      </button>
    </form>
  );
}
