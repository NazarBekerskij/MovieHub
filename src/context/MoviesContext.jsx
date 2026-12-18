import { createContext, useContext, useState } from "react";
import { movies as initialMovies } from "../data/movies";

const MoviesContext = createContext();

export function MoviesProvider({ children }) {
  const [movies, setMovies] = useState(initialMovies);

  function toggleLike(id) {
    setMovies((prev) =>
      prev.map((movie) =>
        movie.id === id ? { ...movie, liked: !movie.liked } : movie
      )
    );
  }

  return (
    <MoviesContext.Provider value={{ movies, toggleLike }}>
      {children}
    </MoviesContext.Provider>
  );
}

export function useMovies() {
  return useContext(MoviesContext);
}