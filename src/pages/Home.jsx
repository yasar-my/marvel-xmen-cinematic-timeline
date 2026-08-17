import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { movies } from "../data/movies";
import MovieCard from "../components/MovieCard";
import Timeline from "../components/Timeline";

export default function Home() {
  const featured = movies.filter((movie) =>
    [
      "the-avengers",
      "deadpool-wolverine",
      "logan",
      "avengers-doomsday",
      "fantastic-four-first-steps",
      "x-men-days-future-past",
    ].includes(movie.id)
  );

  return (
    <div>
      {/* HERO */}
      <section className="hero">
        <div className="hero-orb orb1" />
        <div className="hero-orb orb2" />
        <div className="hero-grid" />

        <div className="hero-content">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="eyebrow"
          >
            THE MULTIVERSE AWAITS
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <span>ENTER THE</span> MARVEL <i>×</i> X-MEN
            <br />
            UNIVERSE
          </motion.h1>

          <p>
            Explore heroes, villains, timelines and stories across the Marvel
            Cinematic Universe and the X-Men mutant saga.
          </p>

          <div className="hero-actions">
            <Link
              to="/movies"
              className="btn btn-primary"
            >
              EXPLORE MOVIES
            </Link>

            <Link
              to="/x-men"
              className="btn btn-ghost"
            >
              ENTER X-MEN
            </Link>
          </div>
        </div>

        <div className="hero-scroll">
          SCROLL TO EXPLORE <span>↓</span>
        </div>
      </section>

      {/* MARVEL / X-MEN */}
      <section className="split-universe">
        <div className="split marvel">
          <span>01</span>

          <h2>MARVEL</h2>

          <p>
            From Iron Man to the multiverse and beyond.
          </p>

          <Link to="/marvel">
            EXPLORE MARVEL →
          </Link>
        </div>

        <div className="split mutant">
          <span>02</span>

          <h2>X-MEN</h2>

          <p>
            Mutants, timelines, Wolverine and the legacy saga.
          </p>

          <Link to="/x-men">
            EXPLORE X-MEN →
          </Link>
        </div>
      </section>

      {/* FEATURED STORIES */}
      <section className="section">
        <div className="section-head">
          <div>
            <span className="eyebrow">
              CURATED PICKS
            </span>

            <h2>FEATURED STORIES</h2>
          </div>

          <Link
            className="text-link"
            to="/movies"
          >
            Explore catalog →
          </Link>
        </div>

        <div className="movie-grid">
          {featured.map((movie, index) => (
            <MovieCard
              movie={movie}
              index={index}
              key={movie.id}
            />
          ))}
        </div>
      </section>

      {/* TIMELINE */}
      <Timeline movies={movies.slice(0, 18)} />

      {/* CTA */}
      <section className="cta">
        <span className="eyebrow">
          ONE UNIVERSE. MANY BRANCHES.
        </span>

        <h2>
          FIND YOUR NEXT
          <br />
          <i>MARVEL</i> STORY.
        </h2>

        <Link
          to="/search"
          className="btn btn-primary"
        >
          SEARCH THE UNIVERSE
        </Link>
      </section>
    </div>
  );
}