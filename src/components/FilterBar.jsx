import React from "react";

export default function FilterBar({ filters, setFilters }) {
  const change = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  return (
    <div className="filters">
      <input
        value={filters.search}
        onChange={(e) => change("search", e.target.value)}
        placeholder="Filter by title, character, year..."
      />

      <select
        value={filters.universe}
        onChange={(e) => change("universe", e.target.value)}
      >
        <option>All</option>
        <option>Marvel</option>
        <option>X-Men</option>
      </select>

      <select
        value={filters.type}
        onChange={(e) => change("type", e.target.value)}
      >
        <option>All</option>
        <option>Movie</option>
        <option>Series</option>
        <option>Special</option>
        <option>Animated series</option>
        <option>Note</option>
      </select>

      <select
        value={filters.category}
        onChange={(e) => change("category", e.target.value)}
      >
        <option>All</option>
        <option>Avengers</option>
        <option>X-Men</option>
        <option>Spider-Man</option>
        <option>Deadpool</option>
        <option>Guardians</option>
        <option>Fantastic Four</option>
        <option>Other Marvel</option>
      </select>
    </div>
  );
}