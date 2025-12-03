import React from 'react';
import styles from './TaskItem.module.css';
import appStyles from '../App.module.css';

const TaskItem = ({ task, onToggleStatus, onDelete }) => {
  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'alta': return '#e74c3c';
      case 'média': return '#f39c12';
      case 'baixa': return '#2ecc71';
      default: return '#95a5a6';
    }
  };

  const getStatusText = (status) => {
    const statusMap = {
      'pendente': 'Pendente',
      'em andamento': 'Em Andamento',
      'concluída': 'Concluída'
    };
    return statusMap[status] || status;
  };

  const getStatusClass = (status) => {
    const statusClassMap = {
      'pendente': styles.statusPending,
      'em andamento': styles.statusProgress,
      'concluída': styles.statusCompleted
    };
    return statusClassMap[status] || '';
  };

  return (
    <div className={`${appStyles.card} ${styles.taskItem} ${task.status === 'concluída' ? styles.completed : ''}`}>
      <div className={styles.taskHeader}>
        <h3 className={styles.taskTitle}>{task.title}</h3>
        <span 
          className={styles.priorityBadge}
          style={{ backgroundColor: getPriorityColor(task.priority) }}
        >
          {task.priority.toUpperCase()}
        </span>
      </div>
      
      <p className={styles.taskDescription}>{task.description}</p>
      
      <div className={styles.taskFooter}>
        <div className={styles.taskMeta}>
          <span className={`${styles.statusBadge} ${getStatusClass(task.status)}`}>
            {getStatusText(task.status)}
          </span>
          <span className={styles.taskId}>ID: {task.id}</span>
        </div>
        
        <div className={styles.taskActions}>
          <button 
            className={`${appStyles.btn} ${task.status === 'concluída' ? appStyles.btnSecondary : appStyles.btnPrimary}`}
            onClick={onToggleStatus}
          >
            {task.status === 'concluída' ? 'Marcar Pendente' : 'Concluir Tarefa'}
          </button>
          <button 
            className={`${appStyles.btn} ${styles.deleteBtn}`}
            onClick={onDelete}
          >
            Excluir
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;