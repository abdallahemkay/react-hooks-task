import { useState } from 'react';
import useTasks from './hooks/useTasks';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import ThemeToggle from './components/ThemeToggle';
import './App.css';

const AppContent = () => {
  const {
    tasks,
    addTask,
    deleteTask,
    toggleDone,
    clearCompleted,
    getStats,
  } = useTasks();

  const { theme } = useTheme();
  const [activeTab, setActiveTab] = useState('all');

  const stats = getStats();

  const filteredTasks = () => {
    switch (activeTab) {
      case 'pending':
        return tasks.filter(task => !task.done);
      case 'completed':
        return tasks.filter(task => task.done);
      default:
        return tasks;
    }
  };

  return (
    <div className={`app ${theme}`}>
      <header className="app-header">
        <div className="header-content">
          <div className="header-left">
            <h1 className="app-title">Task Manager</h1>
            <p className="app-subtitle">Stay organized and productive</p>
          </div>
          <div className="header-right">
            <ThemeToggle />
            <div className="stats-badge">
              <span className="stats-count">{stats.total}</span>
              <span className="stats-label">Total Tasks</span>
            </div>
          </div>
        </div>

        <div className="stats-container">
          <div className="stat-card">
            <span className="stat-value">{stats.pending}</span>
            <span className="stat-label">Pending</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">{stats.completed}</span>
            <span className="stat-label">Completed</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">
              {tasks.length > 0 ? Math.round((stats.completed / stats.total) * 100) : 0}%
            </span>
            <span className="stat-label">Progress</span>
          </div>
        </div>

        <div className="tabs">
          <button
            className={`tab ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            All Tasks ({stats.total})
          </button>
          <button
            className={`tab ${activeTab === 'pending' ? 'active' : ''}`}
            onClick={() => setActiveTab('pending')}
          >
            Pending ({stats.pending})
          </button>
          <button
            className={`tab ${activeTab === 'completed' ? 'active' : ''}`}
            onClick={() => setActiveTab('completed')}
          >
            Completed ({stats.completed})
          </button>
        </div>
      </header>

      <main className="main-content">
        <div className="container">
          <TaskForm onAddTask={addTask} />

          <div className="content-wrapper">
            <TaskList
              tasks={filteredTasks()}
              onToggleDone={toggleDone}
              onDelete={deleteTask}
              onClearCompleted={clearCompleted}
            />
          </div>
        </div>
      </main>

      <footer className="app-footer">
        <div className="footer-content">
          <p>
            {stats.completed} of {stats.total} tasks completed •
            {stats.total > 0 ? ` ${Math.round((stats.completed / stats.total) * 100)}% done` : ' Add your first task!'}
          </p>
          <p className="footer-note">
            Tasks are saved automatically • Press Ctrl+Enter to quickly add tasks
          </p>
        </div>
      </footer>
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
