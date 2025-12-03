import React from 'react';
import styles from './Footer.module.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.info}>
            <h3 className={styles.title}>Task Manager</h3>
            <p>Sistema de gerenciamento de tarefas pessoais</p>
          </div>
          <div className={styles.copyright}>
            <p>&copy; {currentYear} Task Manager. Todos os direitos reservados.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;