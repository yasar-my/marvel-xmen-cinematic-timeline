import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <div className="brand footer-brand">
          M<span>×</span>X
        </div>

        <p>
          A fan-made cinematic frontend experience for exploring
          Marvel and X-Men timelines.
        </p>
      </div>

      <div className="footer-links">
        <Link to="/movies">Movies</Link>
        <Link to="/marvel">Marvel</Link>
        <Link to="/x-men">X-Men</Link>
        <Link to="/characters">Characters</Link>
      </div>

      <div className="footer-copy">
        © 2026 Fan Project · Educational / demonstration use only.
      </div>
    </footer>
  );
}