import React, { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { movies } from "../data/movies";
import MovieGrid from "../components/MovieGrid";

export default function Search({
  initialQuery = "",
  notFound = false,
}) {
  const [params] = useSearchParams();

  const q = params.get("q") ?? initialQuery;

  const results = useMemo(() => {
    if (!q) {
      return movies;
    }

    const searchText = q.toLowerCase();

    return movies.filter((movie) =>
      [
        movie.title,
        movie.year,
        movie.category,
        movie.universe,
        movie.type,
        ...movie.characters.map((character) => character.name),
      ]
        .join(" ")
        .toLowerCase()
        .includes(searchText)
    );
  }, [q]);

  return (
    <div className="page">
      <div className="page-hero compact">
        <span className="eyebrow">SEARCH</span>

        <h1>
          {notFound ? (
            "PAGE NOT FOUND"
          ) : (
            <>
              RESULTS FOR{" "}
              <i>{q || "THE UNIVERSE"}</i>
            </>
          )}
        </h1>

        <p>
          {notFound
            ? "The page you're looking for doesn't exist."
            : `${results.length} matching titles.`}
        </p>
      </div>

      {notFound ? null : (
        <MovieGrid movies={results} />
      )}
    </div>
  );
}