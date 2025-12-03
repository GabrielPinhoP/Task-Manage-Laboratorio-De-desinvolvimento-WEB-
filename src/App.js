import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';
import Home from './Pages/Home';
import Tasks from './Pages/Tasks';
import AddTask from './Pages/AddTask';
import Stats from './Pages/Stats';
import { TaskProvider } from './Context/TaskContext';
import styles from './App.module.css';

function App() {
  return (
    <TaskProvider>
      <Router>
        <div className={styles.app}>
          <Navbar />
          <main className={styles.mainContent}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/tasks" element={<Tasks />} />
              <Route path="/add" element={<AddTask />} />
              <Route path="/stats" element={<Stats />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </TaskProvider>
  );
}

export default App;