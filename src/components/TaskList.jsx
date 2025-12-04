import TaskItem from './TaskItem';
import './TaskList.css';

const TaskList = ({ tasks, onToggleDone, onDelete, onClearCompleted }) => {
    const pendingTasks = tasks.filter(task => !task.done);
    const completedTasks = tasks.filter(task => task.done);

    if (tasks.length === 0) {
        return (
            <div className="empty-state">
                <div className="empty-icon">
                    <svg viewBox="0 0 24 24" width="64" height="64">
                        <path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" fill="currentColor" />
                    </svg>
                </div>
                <h3>No tasks yet</h3>
                <p>Start by adding your first task above!</p>
            </div>
        );
    }

    return (
        <div className="task-list">
            {pendingTasks.length > 0 && (
                <div className="task-section">
                    <div className="section-header">
                        <h3>Pending Tasks ({pendingTasks.length})</h3>
                        <span className="section-badge">To Do</span>
                    </div>
                    <div className="tasks-container">
                        {pendingTasks.map(task => (
                            <TaskItem
                                key={task.id}
                                task={task}
                                onToggleDone={onToggleDone}
                                onDelete={onDelete}
                            />
                        ))}
                    </div>
                </div>
            )}

            {completedTasks.length > 0 && (
                <div className="task-section">
                    <div className="section-header">
                        <div className="section-header-left">
                            <h3>Completed ({completedTasks.length})</h3>
                            <button
                                className="clear-completed-btn"
                                onClick={onClearCompleted}
                                title="Clear all completed tasks"
                            >
                                Clear All
                            </button>
                        </div>
                        <span className="section-badge completed">Done</span>
                    </div>
                    <div className="tasks-container">
                        {completedTasks.map(task => (
                            <TaskItem
                                key={task.id}
                                task={task}
                                onToggleDone={onToggleDone}
                                onDelete={onDelete}
                            />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default TaskList;
