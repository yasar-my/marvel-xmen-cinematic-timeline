import React, { useMemo, useState } from "react";
import { movies } from "../data/movies";
import MovieGrid from "../components/MovieGrid";
import FilterBar from "../components/FilterBar";

export default function Movies() {
  const [filters, setFilters] = useState({
    search: "",
    universe: "All",
    type: "All",
    category: "All",
  });

  const filtered = useMemo(() => {
    return movies.filter((m) => {
      const hay = [
        m.title,
        m.year,
        m.category,
        m.universe,
        ...m.characters.map((c) => c.name),
      ]
        .join(" ")
        .toLowerCase();

      return (
        (!filters.search ||
          hay.includes(filters.search.toLowerCase())) &&
        (filters.universe === "All" ||
          m.universe.includes(filters.universe)) &&
        (filters.type === "All" || m.type === filters.type) &&
        (filters.category === "All" ||
          m.category === filters.category)
      );
    });
  }, [filters]);

  return (
    <div className="page">
      <div className="page-hero">
        <span className="eyebrow">THE COMPLETE CATALOG</span>

        <h1>
          ALL <i>MOVIES</i> & SERIES
        </h1>

        <p>
          Explore every title represented in the supplied Marvel + X-Men
          timeline.
        </p>
      </div>

      <FilterBar
        filters={filters}
        setFilters={setFilters}
      />

      <div className="result-count">
        {filtered.length} titles
      </div>

      <MovieGrid movies={filtered} />
    </div>
  );
}