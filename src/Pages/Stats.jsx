import React from 'react';
import { useTasks } from '../Context/TaskContext';
import styles from './Stats.module.css';
import appStyles from '../App.module.css';

const Stats = () => {
  const { tasks } = useTasks();
  
  // Calcular estatísticas baseadas nas tasks atuais
  const statsData = {
    total: tasks.length,
    completed: tasks.filter(t => t.status === 'concluída').length,
    pending: tasks.filter(t => t.status === 'pendente').length,
    inProgress: tasks.filter(t => t.status === 'em andamento').length,
  };

  // Calcular distribuição por prioridade
  const byPriority = {
    alta: tasks.filter(t => t.priority === 'alta').length,
    média: tasks.filter(t => t.priority === 'média').length,
    baixa: tasks.filter(t => t.priority === 'baixa').length
  };

  const calculatePercentage = (value, total) => {
    return total > 0 ? Math.round((value / total) * 100) : 0;
  };

  const getMonthName = (index) => {
    const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 
                   'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
    return months[index];
  };

  // Dados mensais simulados (em um sistema real, você teria datas reais)
  const currentMonth = new Date().getMonth();
  const monthly = Array(12).fill(0);
  monthly[currentMonth] = tasks.length; // Apenas para demonstração

  const maxMonthly = Math.max(...monthly);

  return (
    <div className={styles.stats}>
      <div className={appStyles.container}>
        <h1 className={appStyles.pageTitle}>Estatísticas</h1>
        
        <div className={styles.statsOverview}>
          <div className={`${appStyles.card} ${styles.statCard}`}>
            <div className={styles.statIcon}>📊</div>
            <div className={styles.statContent}>
              <h3>Total de Tarefas</h3>
              <div className={styles.statNumber}>{statsData.total}</div>
            </div>
          </div>
          
          <div className={`${appStyles.card} ${styles.statCard}`}>
            <div className={styles.statIcon}>✅</div>
            <div className={styles.statContent}>
              <h3>Concluídas</h3>
              <div className={styles.statNumber}>{statsData.completed}</div>
              <div className={styles.statPercentage}>
                {calculatePercentage(statsData.completed, statsData.total)}%
              </div>
            </div>
          </div>
          
          <div className={`${appStyles.card} ${styles.statCard}`}>
            <div className={styles.statIcon}>⏳</div>
            <div className={styles.statContent}>
              <h3>Em Andamento</h3>
              <div className={styles.statNumber}>{statsData.inProgress}</div>
              <div className={styles.statPercentage}>
                {calculatePercentage(statsData.inProgress, statsData.total)}%
              </div>
            </div>
          </div>
          
          <div className={`${appStyles.card} ${styles.statCard}`}>
            <div className={styles.statIcon}>📝</div>
            <div className={styles.statContent}>
              <h3>Taxa de Conclusão</h3>
              <div className={styles.statNumber}>
                {calculatePercentage(statsData.completed, statsData.total)}%
              </div>
              <div className={styles.statLabel}>Média</div>
            </div>
          </div>
        </div>
        
        <div className={styles.chartsContainer}>
          <div className={appStyles.card}>
            <h2 className={styles.chartTitle}>Distribuição por Prioridade</h2>
            <div className={styles.priorityChart}>
              {Object.entries(byPriority).map(([priority, count]) => {
                const percentage = calculatePercentage(count, statsData.total);
                const color = priority === 'alta' ? '#e74c3c' : 
                             priority === 'média' ? '#f39c12' : '#2ecc71';
                
                return (
                  <div key={priority} className={styles.priorityItem}>
                    <div className={styles.priorityInfo}>
                      <div className={styles.priorityLabel}>
                        <span 
                          className={styles.priorityDot} 
                          style={{ backgroundColor: color }}
                        ></span>
                        {priority.toUpperCase()}
                      </div>
                      <div className={styles.priorityCount}>{count} tarefas</div>
                    </div>
                    <div className={styles.progressBar}>
                      <div 
                        className={styles.progressFill}
                        style={{ 
                          width: `${percentage}%`,
                          backgroundColor: color
                        }}
                      ></div>
                    </div>
                    <div className={styles.percentage}>{percentage}%</div>
                  </div>
                );
              })}
            </div>
          </div>
          
          <div className={appStyles.card}>
            <h2 className={styles.chartTitle}>Progresso Mensal</h2>
            <div className={styles.monthlyChart}>
              <div className={styles.chartBars}>
                {monthly.map((count, index) => {
                  const height = maxMonthly > 0 ? (count / maxMonthly) * 150 : 0;
                  
                  return (
                    <div key={index} className={styles.barContainer}>
                      <div 
                        className={styles.bar}
                        style={{ height: `${height}px` }}
                        title={`${count} tarefas`}
                      ></div>
                      <span className={styles.monthLabel}>{getMonthName(index)}</span>
                    </div>
                  );
                })}
              </div>
              <div className={styles.chartLegend}>
                <span className={styles.legendItem}>
                  <span className={styles.legendColor} style={{ backgroundColor: '#3498db' }}></span>
                  Tarefas por mês
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stats;