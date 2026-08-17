import React, { useEffect, useMemo, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LoadingScreen from "./components/LoadingScreen";
import Home from "./pages/Home";
import Movies from "./pages/Movies";
import Universe from "./pages/Universe";
import MovieDetails from "./pages/MovieDetails";
import Characters from "./pages/Characters";
import Search from "./pages/Search";
import About from "./pages/About";
import { movies } from "./data/movies";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }, [pathname]);

  return null;
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();

    if (!q) return [];

    return movies
      .filter((m) =>
        [
          m.title,
          m.year,
          m.universe,
          m.category,
          m.type,
          ...m.characters.map((c) => c.name),
        ]
          .join(" ")
          .toLowerCase()
          .includes(q)
      )
      .slice(0, 8);
  }, [query]);

  if (loading) {
    return <LoadingScreen onDone={() => setLoading(false)} />;
  }

  return (
    <>
      <ScrollToTop />

      <Navbar
        query={query}
        setQuery={setQuery}
        searchResults={searchResults}
      />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movies" element={<Movies />} />
          <Route
            path="/marvel"
            element={<Universe universe="Marvel" />}
          />
          <Route
            path="/x-men"
            element={<Universe universe="X-Men" />}
          />
          <Route
            path="/movie/:id"
            element={<MovieDetails />}
          />
          <Route
            path="/characters"
            element={<Characters />}
          />
          <Route
            path="/search"
            element={<Search initialQuery={query} />}
          />
          <Route
            path="/about"
            element={<About />}
          />
          <Route
            path="*"
            element={<Search initialQuery="" notFound />}
          />
        </Routes>
      </main>

      <Footer />
    </>
  );
}