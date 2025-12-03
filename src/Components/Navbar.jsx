import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Navbar.module.css';

const Navbar = () => {
  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <Link to="/" className={styles.brandLink}>📋 TaskManager</Link>
        </div>
        <ul className={styles.menu}>
          <li className={styles.menuItem}>
            <Link to="/" className={styles.menuLink}>Home</Link>
          </li>
          <li className={styles.menuItem}>
            <Link to="/tasks" className={styles.menuLink}>Tarefas</Link>
          </li>
          <li className={styles.menuItem}>
            <Link to="/add" className={styles.menuLink}>Nova Tarefa</Link>
          </li>
          <li className={styles.menuItem}>
            <Link to="/stats" className={styles.menuLink}>Estatísticas</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;