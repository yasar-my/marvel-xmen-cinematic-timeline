import React from "react";
import { movies } from "../data/movies";
import MovieGrid from "../components/MovieGrid";

export default function Universe({ universe }) {
  const list = movies.filter(
    (movie) =>
      movie.universe.includes(universe) ||
      movie.universe === "Marvel + X-Men"
  );

  return (
    <div
      className={`page universe-page ${
        universe === "X-Men" ? "x-page" : ""
      }`}
    >
      <div className="page-hero">
        <span className="eyebrow">CINEMATIC BRANCH</span>

        <h1>
          {universe === "X-Men" ? (
            <>
              THE <i>MUTANT</i> SAGA
            </>
          ) : (
            <>
              THE <i>MARVEL</i> UNIVERSE
            </>
          )}
        </h1>

        <p>
          {universe === "X-Men"
            ? "Follow the major X-Men / Fox mutant continuity and its multiverse connection."
            : "Explore the MCU timeline from its earliest history to the coming multiverse crossover era."}
        </p>
      </div>

      <div className="universe-stats">
        <div>
          <strong>{list.length}</strong>
          <span>TITLES</span>
        </div>

        <div>
          <strong>
            {list.filter((movie) => movie.type === "Movie").length}
          </strong>
          <span>MOVIES</span>
        </div>

        <div>
          <strong>
            {list.filter((movie) => movie.type === "Series").length}
          </strong>
          <span>SERIES</span>
        </div>
      </div>

      <MovieGrid movies={list} />
    </div>
  );
}