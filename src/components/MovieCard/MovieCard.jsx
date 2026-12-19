import styles from "./MovieCard.module.css";
import { useMovies } from "../../context/MoviesContext";

function MovieCard({ id, title, year, rating, poster, liked }) {
  const { toggleLike } = useMovies();

  const likeClass = liked ? `${styles.like} ${styles.liked}` : styles.like;
  //   якщо liked правда, то клас буде like разом з liked, тобто рожеве сердечко. А якщо ні, то просто like, сіре.
  // Знак питання це «то», двокрапка це «інакше». Змінна likeClass просто зберігає результат, а в кнопці ми її підставляємо.

 


  return (
    <article className={styles.card}>
      <div className={styles.posterWrap}>
        <img className={styles.poster} src={poster} alt={title} />
        <span className={styles.rating}>★ {rating}</span>
        <button className={likeClass} onClick={() => toggleLike(id)}>
          ♥
        </button>
      </div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.year}>{year}</p>
    </article>
  );
}

export default MovieCard;
