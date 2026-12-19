import { useState, useEffect, useRef } from "react";
import { useMovies } from "../../context/MoviesContext";

import styles from "./AddMovieForm.module.css";

import { searchMovies } from "../../api/tmdb";
const PLACEHOLDER = "https://placehold.co/300x450/0b0d1a/6f7290?text=Poster";

function AddMovieForm({ onClose }) {
  const { addMovie } = useMovies();
  const [title, setTitle] = useState("");
  const [year, setYear] = useState("");
  const [rating, setRating] = useState(1);
  const [results, setResults] = useState([]);
  const [poster, setPoster] = useState(PLACEHOLDER);
  const [backdrop, setBackdrop] = useState(null)

  const skipSearch = useRef(false);

  useEffect(() => {
    if (skipSearch.current) {
      skipSearch.current = false;
      return;
    }
    if (title.trim().length < 2) {
      setResults([]);
      return;
    }
    const timer = setTimeout(async () => {
      const found = await searchMovies(title);
      setResults(found.slice(0, 5));
    }, 300);
    return () => clearTimeout(timer);
  }, [title]);

  function handlePick(movie) {
    skipSearch.current = true;
    setTitle(movie.title);
    setYear(movie.release_date?.slice(0, 4) ?? "");
    setPoster(
      movie.poster_path
        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        : PLACEHOLDER,
    );
    setBackdrop(
      movie.backdrop_path
      ? `https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`
      : null
    )
    setResults([]);
  }

  function handleSubmit(e) {
    e.preventDefault();
    addMovie({
      title,
      year: Number(year),
      rating: Number(rating),
      poster,
      backdrop,
    });
    onClose();
  }

  return (
    <div className={styles.overlay} onClick={onClose}>
      <form
        onSubmit={handleSubmit}
        className={styles.form}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className={styles.title}>Додати фільм</h2>

        <div className={styles.top}>
          <img className={styles.preview} src={poster} alt="Постер" />

          <div className={styles.fields}>
            <label className={styles.label}>
              Назва
              <input
                className={styles.input}
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  setPoster(PLACEHOLDER);
                  setBackdrop(null)
                }}
                placeholder="Назва"
                required
              />
            </label>

            <label className={styles.label}>
              Рік
              <input
                className={styles.input}
                value={year}
                onChange={(e) => setYear(e.target.value)}
                placeholder="Рік"
                type="number"
                required
              />
            </label>
          </div>
        </div>

        {results.length > 0 && (
          <ul className={styles.results}>
            {results.map((m) => (
              <li
                key={m.id}
                className={styles.result}
                onClick={() => handlePick(m)}
              >
                <img
                  className={styles.thumb}
                  src={
                    m.poster_path
                      ? `https://image.tmdb.org/t/p/w92${m.poster_path}`
                      : PLACEHOLDER
                  }
                  alt={m.title}
                />
                <span>
                  {m.title} ({m.release_date?.slice(0, 4)})
                </span>
              </li>
            ))}
          </ul>
        )}

      

        <div className={styles.label}>
          Оцінка
          <div className={styles.ratingRow}>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
              <button
                type="button"
                key={n}
                className={
                  n === rating
                    ? `${styles.num} ${styles.numActive}`
                    : styles.num
                }
                onClick={() => setRating(n)}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.actions}>
          <button type="button" className={styles.cancel} onClick={onClose}>
            Скасувати
          </button>
          <button type="submit" className={styles.save}>
            Зберегти
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddMovieForm;
