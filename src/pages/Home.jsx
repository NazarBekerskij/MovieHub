import { Link } from "react-router-dom";
import { Star } from "lucide-react";
import { useMovies } from "../context/MoviesContext";
import MovieCard from "../components/MovieCard/MovieCard";
import styles from "./Home.module.css";

function Home() {
  const { movies } = useMovies();

  if (movies.length === 0) {
    return (
      <section className={styles.empty}>
        <h1 className={styles.emptyTitle}>Тут поки порожньо</h1>
        <p className={styles.emptyText}>
          Додай перший фільм кнопкою «Додати фільм» угорі.
        </p>
      </section>
    );
  }

  const recent = [...movies].sort(
    (a, b) => (b.addedAt ?? 0) - (a.addedAt ?? 0),
  );
  const last = recent[0];

  const topRated = [...movies].sort((a, b) => b.rating - a.rating);

  const average = (
    movies.reduce((sum, movie) => sum + movie.rating, 0) / movies.length
  ).toFixed(1);

  const likedCount = movies.filter((movie) => movie.liked).length;

  return (
    <div className={styles.home}>
      <section className={styles.hero}>
        {last.backdrop ? (
          <div
            className={styles.heroBackdrop}
            style={{ backgroundImage: `url(${last.backdrop})` }}
          />
        ) : (
          <div
            className={styles.heroBg}
            style={{ backgroundImage: `url(${last.poster})` }}
          />
        )}
        <img className={styles.heroPoster} src={last.poster} alt={last.title} />

        <div className={styles.heroInfo}>
          <div>
            <p className={styles.label}>Востаннє додано</p>
            <h1 className={styles.heroTitle}>{last.title}</h1>
            <p className={styles.heroMeta}>
              {last.year} · <Star size={14} className={styles.star} />{" "}
              {last.rating}
              {last.liked && " · в обраному"}
            </p>
          </div>

          <div className={styles.stats}>
            <div>
              <p className={styles.statValue}>{movies.length}</p>
              <p className={styles.statLabel}>фільмів</p>
            </div>
            <div>
              <p className={styles.statValue}>{average}</p>
              <p className={styles.statLabel}>середня оцінка</p>
            </div>
            <div>
              <p className={styles.statValue}>{likedCount}</p>
              <p className={styles.statLabel}>в обраному</p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <h2 className={styles.sectionTitle}>Нещодавно додані</h2>
          <Link to="/library" className={styles.more}>
            Уся бібліотека →
          </Link>
        </div>
        <div className={styles.row}>
          {recent.slice(0, 5).map((movie) => (
            <MovieCard key={movie.id} {...movie} />
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <h2 className={styles.sectionTitle}>Найвищі оцінки</h2>
        </div>
        <div className={styles.row}>
          {topRated.slice(0, 5).map((movie) => (
            <MovieCard key={movie.id} {...movie} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
