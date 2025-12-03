import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Home.module.css';
import appStyles from '../App.module.css';

const Home = () => {
  return (
    <div className={styles.home}>
      <div className={appStyles.container}>
        <h1 className={appStyles.pageTitle}>Bem-vindo ao Task Manager</h1>
        
        <div className={styles.hero}>
          <p className={styles.subtitle}>Gerencie suas tarefas de forma simples e eficiente</p>
          <div className={styles.buttons}>
            <Link to="/tasks" className={`${appStyles.btn} ${appStyles.btnPrimary}`}>
              Ver Minhas Tarefas
            </Link>
            <Link to="/add" className={`${appStyles.btn} ${appStyles.btnSecondary}`}>
              Criar Nova Tarefa
            </Link>
          </div>
        </div>
        
        <div className={appStyles.card}>
          <h2 className={styles.sectionTitle}>Recursos Principais</h2>
          <div className={styles.features}>
            <div className={styles.feature}>
              <div className={styles.featureIcon}>📋</div>
              <h3>Lista Organizada</h3>
              <p>Mantenha todas suas tarefas em um só lugar</p>
            </div>
            <div className={styles.feature}>
              <div className={styles.featureIcon}>✅</div>
              <h3>Status Dinâmico</h3>
              <p>Altere o status das tarefas facilmente</p>
            </div>
            <div className={styles.feature}>
              <div className={styles.featureIcon}>📊</div>
              <h3>Estatísticas</h3>
              <p>Acompanhe seu progresso com gráficos</p>
            </div>
            <div className={styles.feature}>
              <div className={styles.featureIcon}>📱</div>
              <h3>Totalmente Responsivo</h3>
              <p>Acesse de qualquer dispositivo</p>
            </div>
          </div>
        </div>
        
        <div className={appStyles.card}>
          <h2 className={styles.sectionTitle}>Comece Agora</h2>
          <p className={styles.startText}>
            Clique em "Criar Nova Tarefa" para adicionar sua primeira tarefa ou 
            acesse "Tarefas" para ver sua lista existente.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;