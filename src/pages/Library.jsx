import { useState } from "react";
import { useMovies } from "../context/MoviesContext";
import MovieCard from "../components/MovieCard/MovieCard";
import styles from "./Library.module.css";

const FILTERS = [
  { id: "all", label: "Усі" },
  { id: "liked", label: "Обране" },
  { id: "top", label: "9–10 ★" },
];

function Library() {
  const { movies, query } = useMovies();
  const [filter, setFilter] = useState("all");

  const visibleMovies = movies
    .filter((movie) =>
      movie.title.toLowerCase().includes(query.trim().toLowerCase())
    )
    .filter((movie) => {
      if (filter === "liked") return movie.liked;
      if (filter === "top") return movie.rating >= 9;
      return true;
    });

  return (
    <section>
      <div className={styles.titleRow}>
        <h1 className={styles.title}>Моя бібліотека</h1>
        <span className={styles.count}>{visibleMovies.length} фільмів</span>
      </div>

      <div className={styles.chips}>
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            className={
              f.id === filter ? `${styles.chip} ${styles.chipActive}` : styles.chip
            }
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="grid">
        {visibleMovies.map((movie) => (
          <MovieCard key={movie.id} {...movie} />
        ))}
      </div>
    </section>
  );
}

export default Library;