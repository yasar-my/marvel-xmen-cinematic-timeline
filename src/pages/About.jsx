import React from "react";

export default function About() {
  return (
    <div className="page about">
      <div className="page-hero">
        <span className="eyebrow">ABOUT THE PROJECT</span>

        <h1>
          BUILT FOR THE <i>FANS</i>
        </h1>

        <p>
          A premium React frontend concept for navigating Marvel and X-Men
          cinematic timelines.
        </p>
      </div>

      <div className="about-grid">
        <article>
          <span>01</span>
          <h2>DATA FIRST</h2>
          <p>
            The supplied timeline is kept as the single source of truth in{" "}
            <code>src/data/movies.js</code>, making titles and metadata easy
            to maintain.
          </p>
        </article>

        <article>
          <span>02</span>
          <h2>CINEMATIC UX</h2>
          <p>
            Framer Motion powers entrance, hover and page interactions while
            CSS handles the visual system and responsive layout.
          </p>
        </article>

        <article>
          <span>03</span>
          <h2>TRAILER READY</h2>
          <p>
            Add authorized YouTube embed URLs to a movie record to activate
            the cinematic trailer modal.
          </p>
        </article>

        <article>
          <span>04</span>
          <h2>LEGAL BY DESIGN</h2>
          <p>
            Download links are placeholders. Replace them only with legally
            authorized sources.
          </p>
        </article>
      </div>

      <div className="disclaimer">
        <strong>
          Fan-made educational / demonstration project.
        </strong>
        <br />
        Marvel, X-Men, characters, logos and related properties belong to
        their respective owners.
      </div>
    </div>
  );
}