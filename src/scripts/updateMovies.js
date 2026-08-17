import fs from "fs";
import axios from "axios";

const TMDB_API_KEY = "YOUR_TMDB_API_KEY";

const inputFile = "./src/data/movies.js";

const content = fs.readFileSync(inputFile, "utf8");

const start = content.indexOf("[");
const end = content.lastIndexOf("]") + 1;

const movies = JSON.parse(content.slice(start, end));

const sleep = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

async function searchMovie(title) {
  try {
    const response = await axios.get(
      "https://api.themoviedb.org/3/search/multi",
      {
        params: {
          api_key: TMDB_API_KEY,
          query: title,
          language: "en-US",
        },
      }
    );

    const result = response.data.results.find(
      (item) =>
        item.media_type === "movie" ||
        item.media_type === "tv"
    );

    return result || null;
  } catch (error) {
    console.log("Search failed:", title);
    return null;
  }
}

async function getDetails(id, type) {
  try {
    const response = await axios.get(
      `https://api.themoviedb.org/3/${type}/${id}`,
      {
        params: {
          api_key: TMDB_API_KEY,
          append_to_response: "credits,videos",
          language: "en-US",
        },
      }
    );

    return response.data;
  } catch {
    return null;
  }
}

async function updateMovies() {
  console.log(`Updating ${movies.length} titles...\n`);

  for (let i = 0; i < movies.length; i++) {
    const movie = movies[i];

    console.log(
      `[${i + 1}/${movies.length}] ${movie.title}`
    );

    const search = await searchMovie(movie.title);

    if (!search) {
      console.log("  ❌ Not found\n");
      continue;
    }

    const type =
      search.media_type === "tv"
        ? "tv"
        : "movie";

    const details = await getDetails(
      search.id,
      type
    );

    if (!details) {
      continue;
    }

    // Poster
    if (details.poster_path) {
      movie.poster =
        `https://image.tmdb.org/t/p/w500${details.poster_path}`;
    }

    // Backdrop
    if (details.backdrop_path) {
      movie.backdrop =
        `https://image.tmdb.org/t/p/original${details.backdrop_path}`;
    }

    // Trailer
    const trailer = details.videos?.results?.find(
      (video) =>
        video.site === "YouTube" &&
        video.type === "Trailer" &&
        video.official === true
    );

    if (trailer) {
      movie.trailerUrl =
        `https://www.youtube.com/embed/${trailer.key}`;
    }

    // Characters
    if (details.credits?.cast?.length) {
      movie.characters =
        details.credits.cast
          .slice(0, 6)
          .map((character) => ({
            name: character.character,
            actor: character.name,
            image: character.profile_path
              ? `https://image.tmdb.org/t/p/w500${character.profile_path}`
              : "",
          }));
    }

    await sleep(300);

    console.log("  ✅ Updated\n");
  }

  const output =
    `export const movies = ${JSON.stringify(
      movies,
      null,
      2
    )};\n\n` +
    `export const universes = ["All", "Marvel", "X-Men"];\n` +
    `export const types = ["All", "Movie", "Series", "Special", "Animated series", "Note"];\n` +
    `export const categories = ["All", "Avengers", "X-Men", "Spider-Man", "Deadpool", "Guardians", "Fantastic Four", "Other Marvel"];\n`;

  fs.writeFileSync(inputFile, output);

  console.log("=================================");
  console.log("🎬 MOVIE DATA UPDATED SUCCESSFULLY");
  console.log("=================================");
}

updateMovies();