import { Search, Plus } from "lucide-react";
import { useMovies } from "../../context/MoviesContext";
import styles from "./Header.module.css";

function Header({ onAddClick }) {
  const { query, setQuery } = useMovies();

  return (
    <header className={styles.header}>
      <label className={styles.search}>
        <Search size={18} className={styles.icon} />
        <input
          className={styles.input}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Пошук фільмів"
        />
      </label>

      <button type="button" className={styles.add} onClick={onAddClick}>
        <Plus size={18} />
        Додати фільм
      </button>
    </header>
  );
}

export default Header;