import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTasks } from '../Context/TaskContext';
import styles from './AddTask.module.css';
import appStyles from '../App.module.css';

const AddTask = () => {
  const navigate = useNavigate();
  const { addTask } = useTasks();
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'média',
    status: 'pendente'
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) {
      newErrors.title = 'O título é obrigatório';
    }
    
    if (formData.title.length > 100) {
      newErrors.title = 'O título deve ter no máximo 100 caracteres';
    }
    
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    
    
    addTask(formData);
    
    
    alert('Tarefa criada com sucesso!');
    
    
    navigate('/tasks');
  };

  const handleReset = () => {
    setFormData({
      title: '',
      description: '',
      priority: 'média',
      status: 'pendente'
    });
    setErrors({});
  };

  return (
    <div className={styles.addTask}>
      <div className={appStyles.container}>
        <h1 className={appStyles.pageTitle}>Nova Tarefa</h1>
        
        <div className={appStyles.card}>
          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.formGroup}>
              <label htmlFor="title" className={styles.label}>
                Título *
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className={`${styles.input} ${errors.title ? styles.inputError : ''}`}
                placeholder="Digite o título da tarefa"
                maxLength="100"
              />
              {errors.title && (
                <span className={styles.errorMessage}>{errors.title}</span>
              )}
            </div>
            
            <div className={styles.formGroup}>
              <label htmlFor="description" className={styles.label}>
                Descrição
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                className={styles.textarea}
                rows="4"
                placeholder="Descreva a tarefa (opcional)"
                maxLength="500"
              ></textarea>
            </div>
            
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label htmlFor="priority" className={styles.label}>
                  Prioridade
                </label>
                <select
                  id="priority"
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                  className={styles.select}
                >
                  <option value="baixa">Baixa</option>
                  <option value="média">Média</option>
                  <option value="alta">Alta</option>
                </select>
              </div>
              
              <div className={styles.formGroup}>
                <label htmlFor="status" className={styles.label}>
                  Status
                </label>
                <select
                  id="status"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className={styles.select}
                >
                  <option value="pendente">Pendente</option>
                  <option value="em andamento">Em Andamento</option>
                  <option value="concluída">Concluída</option>
                </select>
              </div>
            </div>
            
            <div className={styles.formActions}>
              <button 
                type="submit" 
                className={`${appStyles.btn} ${appStyles.btnPrimary}`}
              >
                Criar Tarefa
              </button>
              <button 
                type="button" 
                onClick={handleReset}
                className={`${appStyles.btn} ${appStyles.btnSecondary}`}
              >
                Limpar
              </button>
              <button 
                type="button" 
                onClick={() => navigate('/tasks')}
                className={`${appStyles.btn} ${appStyles.btnSecondary}`}
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddTask;