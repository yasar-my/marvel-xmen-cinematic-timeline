import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function MovieCard({ movie, index = 0 }) {
  return (
    <motion.article
      className="movie-card"
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{
        once: true,
        margin: "-40px",
      }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.03, 0.25),
      }}
      whileHover={{ y: -8 }}
    >
      <Link
        to={`/movie/${movie.id}`}
        className="poster-wrap"
      >
        <img
          src={movie.poster}
          alt={`${movie.title} poster`}
          loading="lazy"
        />

        <div className="card-shade" />

        <span className="card-type">
          {movie.type}
        </span>

        <span className="card-year">
          {movie.year}
        </span>

        <div className="card-cta">
          VIEW DETAILS
        </div>
      </Link>

      <div className="card-info">
        <h3>{movie.title}</h3>

        <p>
          {movie.universe} · {movie.category}
        </p>
      </div>
    </motion.article>
  );
}