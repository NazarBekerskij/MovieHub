import styles from "./MovieCard.module.css";

function MovieCard({ title, year, rating, poster, liked }) {
  return (
    <article className={styles.card}>
      <div className={styles.posterWrap}>
        <img className={styles.poster} src={poster} alt={title} />
        <span className={styles.rating}>★ {rating}</span>
        <span className={`${styles.like} ${liked ? styles.liked : ""}`}>♥</span>
      </div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.year}>{year}</p>
    </article>
  );
}

export default MovieCard;