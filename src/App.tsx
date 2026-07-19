import css from "./App.module.css";
import { useEffect, useState } from "react";
import { Toaster, toast } from "react-hot-toast";

import SearchBar from "./components/SearchBar/SearchBar";
import MovieGrid from "./components/MovieGrid/MovieGrid";
import Loader from "./components/Loader/Loader";
import ErrorMessage from "./components/ErrorMessage/ErrorMessage";
import MovieModal from "./components/MovieModal/MovieModal";

import { fetchMovies } from "./services/movieService";
import type { Movie } from "./types/movie";

export default function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  useEffect(() => {
    if (!query) return;

    async function getMovies() {
      try {
        setLoading(true);
        setError(false);

        const data = await fetchMovies(query);

        if (data.length === 0) {
          toast("No movies found for your request.");
        }

        setMovies(data);
      } catch (error) {
        console.error(error);
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    getMovies();
  }, [query]);

  return (
  <div className={css.app}>
    <Toaster position="top-right" />

    <SearchBar
      onSubmit={(newQuery) => {
        setMovies([]);
        setQuery(newQuery);
      }}
    />

    {loading && <Loader />}

    {error && <ErrorMessage />}

    {!loading && !error && (
      <MovieGrid
        movies={movies}
        onSelect={(movie) => setSelectedMovie(movie)}
      />
    )}

    {selectedMovie && (
      <MovieModal
        movie={selectedMovie}
        onClose={() => setSelectedMovie(null)}
      />
    )}
  </div>
);
}