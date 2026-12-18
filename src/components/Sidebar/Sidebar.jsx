import { NavLink } from "react-router-dom";
import styles from "./Sidebar.module.css";

import { Play, House, Clapperboard, Heart, ChartNoAxesColumn, Settings } from "lucide-react";

function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.content}>
        <div className={styles.logo}>
          <Play className={styles.logoIcon} />
          <h2 className={styles.logoTitle}>MovieHub</h2>
        </div>

        <nav className={styles.navigation}>
          <ul className={styles.list}>
            <li>
              <NavLink to="/" end className={styles.item}>
                <House />Головна
              </NavLink>
            </li>
            <li>
              <NavLink to="/library" className={styles.item}>
                <Clapperboard />Моя бібліотека
              </NavLink>
            </li>
            <li>
              <NavLink to="/favorites" className={styles.item}>
                <Heart />Обране
              </NavLink>
            </li>
            <li>
              <NavLink to="/stats" className={styles.item}>
                <ChartNoAxesColumn />Статистика
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>

      <div className={styles.profile}>
        <span className={styles.avatar}>Н</span>
        <p className={styles.username}>Nazar</p>
        <Settings className={styles.settings} />
      </div>
    </aside>
  );
}

export default Sidebar;