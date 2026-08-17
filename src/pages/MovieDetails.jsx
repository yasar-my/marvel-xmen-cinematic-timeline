import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { movies } from "../data/movies";
import TrailerModal from "../components/TrailerModal";

export default function MovieDetails() {
  const { id } = useParams();

  const movie = movies.find((m) => m.id === id);

  const [trailer, setTrailer] = useState(false);

  if (!movie) {
    return (
      <div className="page">
        <div className="not-found">
          <span className="eyebrow">ERROR 404</span>

          <h1>MOVIE NOT FOUND</h1>

          <Link
            className="btn btn-primary"
            to="/movies"
          >
            RETURN TO MOVIES
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="details">
      <section
        className="detail-hero"
        style={{
          backgroundImage: `
            linear-gradient(
              90deg,
              rgba(4,4,8,.98),
              rgba(4,4,8,.68),
              rgba(4,4,8,.18)
            ),
            url(${movie.backdrop})
          `,
        }}
      >
        <div className="detail-content">
          <span className="eyebrow">
            {movie.universe} · {movie.type}
          </span>

          <h1>{movie.title}</h1>

          <div className="meta">
            {movie.year} <b>•</b> {movie.category}
          </div>

          <p>{movie.description}</p>

          <div className="hero-actions">
            {movie.trailerUrl ? (
              <button
                className="btn btn-primary"
                onClick={() => setTrailer(true)}
              >
                WATCH TRAILER
              </button>
            ) : (
              <button
                className="btn btn-primary"
                onClick={() =>
                  alert(
                    "Add a YouTube embed URL in movies.js to enable the trailer."
                  )
                }
              >
                WATCH TRAILER
              </button>
            )}

            <a
              className="btn btn-ghost"
              href={movie.downloadUrl}
            >
              DOWNLOAD MOVIE
            </a>
          </div>
        </div>
      </section>

      <section className="detail-body">
        <div className="detail-poster">
          <img
            src={movie.poster}
            alt={`${movie.title} poster`}
          />
        </div>

        <div className="characters">
          <span className="eyebrow">
            CAST & CHARACTERS
          </span>

          <h2>CHARACTERS</h2>

          {movie.characters.length ? (
            <div className="character-row">
              {movie.characters.map((character) => (
                <div
                  className="character"
                  key={character.name}
                >
                  <img
                    src={character.image}
                    alt={character.name}
                  />

                  <strong>{character.name}</strong>

                  <span>{character.actor}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty small">
              Character data can be added to this title in{" "}
              <code>src/data/movies.js</code>.
            </div>
          )}
        </div>
      </section>

      {trailer && (
        <TrailerModal
          url={movie.trailerUrl}
          title={movie.title}
          onClose={() => setTrailer(false)}
        />
      )}
    </div>
  );
}