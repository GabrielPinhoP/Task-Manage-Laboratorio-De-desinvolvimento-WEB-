import React, { createContext, useState, useEffect, useContext } from 'react';

const TaskContext = createContext();

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks deve ser usado dentro de TaskProvider');
  }
  return context;
};

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState(() => {
    
    const savedTasks = localStorage.getItem('tasks');
    return savedTasks ? JSON.parse(savedTasks) : [
      { id: 1, title: 'Estudar React', description: 'Completar tutorial de componentes', status: 'pendente', priority: 'alta' },
      { id: 2, title: 'Comprar mantimentos', description: 'Ir ao supermercado', status: 'concluída', priority: 'média' },
      { id: 3, title: 'Fazer exercícios', description: 'Treino na academia - 1h', status: 'pendente', priority: 'alta' },
      { id: 4, title: 'Ler livro', description: 'Capítulo 5 - React Avançado', status: 'em andamento', priority: 'média' },
      { id: 5, title: 'Reunião de projeto', description: 'Discussão de novas features', status: 'pendente', priority: 'alta' },
    ];
  });

  
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (newTask) => {
    const id = tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1;
    setTasks([...tasks, { ...newTask, id }]);
  };

  const updateTaskStatus = (taskId) => {
    setTasks(tasks.map(task => {
      if (task.id === taskId) {
        const newStatus = task.status === 'concluída' ? 'pendente' : 'concluída';
        return { ...task, status: newStatus };
      }
      return task;
    }));
  };

  const deleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  const updateTask = (taskId, updatedTask) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, ...updatedTask } : task
    ));
  };

  const value = {
    tasks,
    addTask,
    updateTaskStatus,
    deleteTask,
    updateTask
  };

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
};