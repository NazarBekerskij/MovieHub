import { createContext, useContext, useEffect, useState } from "react";
import { movies as initialMovies } from "../data/movies";
import { nanoid } from "nanoid";

const MoviesContext = createContext();

export function MoviesProvider({ children }) {
  const [query, setQuery] = useState("")


  const [movies, setMovies] = useState(() => {
    const saved = localStorage.getItem("movies");
    return saved ? JSON.parse(saved) : initialMovies;
  });


  useEffect(() => {
    localStorage.setItem("movies", JSON.stringify(movies))
  }, [movies])


  function toggleLike(id) {
    setMovies((prev) =>
      prev.map((movie) =>
        movie.id === id ? { ...movie, liked: !movie.liked } : movie
      )
    );
  }


  function addMovie (movie)  {
    setMovies((prev) => [
      {
        ...movie, 
        id: nanoid(), 
        liked: false,
        addedAt: Date.now()
      },
      ...prev
    ])
  }

  function removeMovie (id) {
    setMovies((prev) => prev.filter((movie) => movie.id !== id))
  }

  return (
    <MoviesContext.Provider value={{ movies, toggleLike, addMovie, removeMovie,  query, setQuery}}>
      {children}
    </MoviesContext.Provider>
  );
}

export function useMovies() {
  return useContext(MoviesContext);
}