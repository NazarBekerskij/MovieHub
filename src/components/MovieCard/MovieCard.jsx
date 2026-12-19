import styles from "./MovieCard.module.css";
import { useMovies } from "../../context/MoviesContext";
import { Star, Heart, Trash2 } from "lucide-react";
import { useState } from "react";
import ConfirmModal from "../ConfirmModal/ConfirmModal";

function MovieCard({ id, title, year, rating, poster, liked }) {
  const { toggleLike, removeMovie } = useMovies();
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const likeClass = liked ? `${styles.like} ${styles.liked}` : styles.like;

  return (
    <article className={styles.card}>
      <div className={styles.posterWrap}>
        <img className={styles.poster} src={poster} alt={title} />

        <span className={styles.rating}>
          <Star size={14} className={styles.star} />
          {rating}
        </span>

        <button
          type="button"
          className={likeClass}
          onClick={() => toggleLike(id)}
          aria-label={liked ? "Прибрати з обраного" : "Додати в обране"}
        >
          <Heart size={15} />
        </button>

        <button
          type="button"
          className={styles.remove}
          onClick={() => setIsConfirmOpen(true)}
          aria-label="Видалити фільм"
        >
          <Trash2 size={15} />
        </button>
      </div>

      <h3 className={styles.title}>{title}</h3>
      <p className={styles.year}>{year}</p>

      {isConfirmOpen && (
        <ConfirmModal
          title="Видалити фільм?"
          text={`«${title}» зникне з бібліотеки. Це не можна скасувати.`}
          confirmLabel="Видалити"
          onConfirm={() => removeMovie(id)}
          onCancel={() => setIsConfirmOpen(false)}
        />
      )}
    </article>
  );
}

export default MovieCard;