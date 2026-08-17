import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Menu, Search, X } from "lucide-react";

export default function Navbar({
  query,
  setQuery,
  searchResults,
}) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const links = [
    ["/", "Home"],
    ["/movies", "Movies"],
    ["/marvel", "Marvel"],
    ["/x-men", "X-Men"],
    ["/characters", "Characters"],
    ["/about", "About"],
  ];

  const submit = (e) => {
    e.preventDefault();

    if (query.trim()) {
      navigate(
        `/search?q=${encodeURIComponent(query.trim())}`
      );
    }
  };

  return (
    <header className="navbar">
      {/* Logo */}
      <Link to="/" className="brand">
        M<span>×</span>X
      </Link>

      {/* Navigation */}
      <nav
        className={
          open ? "nav-links open" : "nav-links"
        }
      >
        {links.map(([to, label]) => (
          <NavLink
            key={to}
            to={to}
            onClick={() => setOpen(false)}
          >
            {label}
          </NavLink>
        ))}
      </nav>

      {/* Search */}
      <form
        className="nav-search"
        onSubmit={submit}
      >
        <Search size={17} />

        <input
          value={query}
          onChange={(e) =>
            setQuery(e.target.value)
          }
          placeholder="Search movies, heroes..."
          aria-label="Search"
        />

        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
          >
            <X size={15} />
          </button>
        )}

        {query && searchResults.length > 0 && (
          <div className="search-pop">
            {searchResults.map((movie) => (
              <Link
                key={movie.id}
                to={`/movie/${movie.id}`}
                onClick={() => setQuery("")}
              >
                <span>{movie.title}</span>
                <small>{movie.year}</small>
              </Link>
            ))}
          </div>
        )}
      </form>

      {/* Mobile Menu */}
      <button
        className="menu-btn"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}