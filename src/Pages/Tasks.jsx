import React, { useState } from 'react';
import TaskItem from '../Components/TaskItem';
import { useTasks } from '../Context/TaskContext';
import styles from './Tasks.module.css';
import appStyles from '../App.module.css';

const Tasks = () => {
  const { tasks, updateTaskStatus, deleteTask } = useTasks();
  const [filter, setFilter] = useState('todos');

  const filteredTasks = filter === 'todos' 
    ? tasks 
    : tasks.filter(task => task.status === filter);

  const getStats = () => {
    return {
      total: tasks.length,
      completed: tasks.filter(t => t.status === 'concluída').length,
      pending: tasks.filter(t => t.status === 'pendente').length,
      inProgress: tasks.filter(t => t.status === 'em andamento').length,
    };
  };

  const stats = getStats();

  return (
    <div className={styles.tasks}>
      <div className={appStyles.container}>
        <h1 className={appStyles.pageTitle}>Minhas Tarefas</h1>
        
        <div className={appStyles.card}>
          <div className={styles.statsContainer}>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>{stats.total}</span>
              <span className={styles.statLabel}>Total</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>{stats.completed}</span>
              <span className={styles.statLabel}>Concluídas</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>{stats.pending}</span>
              <span className={styles.statLabel}>Pendentes</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>{stats.inProgress}</span>
              <span className={styles.statLabel}>Em Andamento</span>
            </div>
          </div>
        </div>
        
        <div className={appStyles.card}>
          <div className={styles.filterContainer}>
            <div className={styles.filterButtons}>
              <button 
                className={`${appStyles.btn} ${filter === 'todos' ? appStyles.btnPrimary : appStyles.btnSecondary}`}
                onClick={() => setFilter('todos')}
              >
                Todos
              </button>
              <button 
                className={`${appStyles.btn} ${filter === 'pendente' ? appStyles.btnPrimary : appStyles.btnSecondary}`}
                onClick={() => setFilter('pendente')}
              >
                Pendentes
              </button>
              <button 
                className={`${appStyles.btn} ${filter === 'concluída' ? appStyles.btnPrimary : appStyles.btnSecondary}`}
                onClick={() => setFilter('concluída')}
              >
                Concluídas
              </button>
              <button 
                className={`${appStyles.btn} ${filter === 'em andamento' ? appStyles.btnPrimary : appStyles.btnSecondary}`}
                onClick={() => setFilter('em andamento')}
              >
                Em Andamento
              </button>
            </div>
          </div>
        </div>
        
        <div className={styles.tasksList}>
          {filteredTasks.length === 0 ? (
            <div className={styles.emptyState}>
              <p>Nenhuma tarefa encontrada com o filtro selecionado.</p>
            </div>
          ) : (
            filteredTasks.map(task => (
              <TaskItem 
                key={task.id}
                task={task}
                onToggleStatus={() => updateTaskStatus(task.id)}
                onDelete={() => deleteTask(task.id)}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Tasks;