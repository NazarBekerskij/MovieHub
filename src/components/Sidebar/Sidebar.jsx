import { NavLink, Link } from "react-router-dom";
import { Play, Home, Clapperboard, Heart, BarChart3, Settings } from "lucide-react";
import styles from "./Sidebar.module.css";

const LINKS = [
  { to: "/", label: "Головна", icon: Home },
  { to: "/library", label: "Моя бібліотека", icon: Clapperboard },
  { to: "/favorites", label: "Обране", icon: Heart },
  { to: "/stats", label: "Статистика", icon: BarChart3 },
];

function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div>
        <Link to="/" className={styles.logo}>
          <Play size={20} className={styles.logoIcon} />
          MovieHub
        </Link>

        <nav className={styles.nav}>
          {LINKS.map(({ to, label, icon: Icon }, i) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              style={{ "--i": i }}
              className={({ isActive }) =>
                isActive ? `${styles.item} ${styles.active}` : styles.item
              }
            >
              <Icon size={18} className={styles.icon} />
              {label}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className={styles.profile}>
        <span className={styles.avatar}>Н</span>
        <span className={styles.name}>Nazar</span>
        <button type="button" className={styles.settings} aria-label="Налаштування">
          <Settings size={18} />
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;