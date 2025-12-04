import { useState, useEffect } from 'react';

const useTasks = () => {
    // Load tasks from localStorage on initial render
    const getInitialTasks = () => {
        const savedTasks = localStorage.getItem('task-manager-tasks');
        return savedTasks ? JSON.parse(savedTasks) : [];
    };

    const [tasks, setTasks] = useState(getInitialTasks);

    // Save tasks to localStorage whenever tasks change
    useEffect(() => {
        localStorage.setItem('task-manager-tasks', JSON.stringify(tasks));
    }, [tasks]);

    const addTask = (newTask) => {
        const taskWithId = {
            ...newTask,
            id: Date.now().toString(), // Simple unique ID
            createdAt: new Date().toISOString(),
        };
        setTasks(prev => [taskWithId, ...prev]);
    };

    const deleteTask = (taskId) => {
        setTasks(prev => prev.filter(task => task.id !== taskId));
    };

    const toggleDone = (taskId) => {
        setTasks(prev => prev.map(task =>
            task.id === taskId ? { ...task, done: !task.done } : task
        ));
    };

    const updateTask = (taskId, updates) => {
        setTasks(prev => prev.map(task =>
            task.id === taskId ? { ...task, ...updates } : task
        ));
    };

    const clearCompleted = () => {
        setTasks(prev => prev.filter(task => !task.done));
    };

    const getStats = () => {
        const total = tasks.length;
        const completed = tasks.filter(task => task.done).length;
        const pending = total - completed;
        return { total, completed, pending };
    };

    return {
        tasks,
        setTasks,
        addTask,
        deleteTask,
        toggleDone,
        updateTask,
        clearCompleted,
        getStats,
    };
};

export default useTasks;
