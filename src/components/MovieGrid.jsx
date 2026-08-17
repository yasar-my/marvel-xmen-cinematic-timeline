import React from "react";
import MovieCard from "./MovieCard";

export default function MovieGrid({ movies }) {
  if (!movies.length) {
    return (
      <div className="empty">
        No titles match your filters.
      </div>
    );
  }

  return (
    <div className="movie-grid">
      {movies.map((movie, index) => (
        <MovieCard
          movie={movie}
          index={index}
          key={movie.id}
        />
      ))}
    </div>
  );
}