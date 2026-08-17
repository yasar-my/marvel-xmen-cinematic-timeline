import React from "react";
import { Link } from "react-router-dom";

export default function Timeline({ movies }) {
  return (
    <section className="timeline-section">
      <div className="section-head">
        <div>
          <span className="eyebrow">
            THE CHRONICLE
          </span>

          <h2>UNIVERSE TIMELINE</h2>
        </div>

        <Link
          className="text-link"
          to="/movies"
        >
          View all →
        </Link>
      </div>

      <div className="timeline">
        {movies.map((movie, index) => (
          <Link
            to={`/movie/${movie.id}`}
            className="timeline-item"
            key={`${movie.id}-${index}`}
          >
            <span className="dot" />

            <small>{movie.year}</small>

            <strong>{movie.title}</strong>

            <em>{movie.universe}</em>
          </Link>
        ))}
      </div>
    </section>
  );
}