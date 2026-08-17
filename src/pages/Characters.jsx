import React from "react";
import { movies } from "../data/movies";
import { Link } from "react-router-dom";

export default function Characters() {
  const map = new Map();

  movies.forEach((movie) => {
    movie.characters.forEach((character) => {
      const key = character.name;

      if (!map.has(key)) {
        map.set(key, {
          ...character,
          movies: [],
        });
      }

      map.get(key).movies.push(movie);
    });
  });

  const chars = [...map.values()];

  return (
    <div className="page">
      <div className="page-hero">
        <span className="eyebrow">HEROES & MUTANTS</span>

        <h1>
          CHARACTER <i>GALLERY</i>
        </h1>

        <p>
          Key character entries included with the supplied movie universe
          dataset.
        </p>
      </div>

      <div className="character-gallery">
        {chars.map((character) => (
          <div
            className="gallery-card"
            key={character.name}
          >
            <img
              src={character.image}
              alt={character.name}
            />

            <div>
              <h3>{character.name}</h3>

              <p>{character.actor}</p>

              <div>
                {character.movies
                  .slice(0, 3)
                  .map((movie) => (
                    <Link
                      key={movie.id}
                      to={`/movie/${movie.id}`}
                    >
                      {movie.title}
                    </Link>
                  ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}