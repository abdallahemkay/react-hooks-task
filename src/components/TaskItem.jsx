import './TaskItem.css';

const TaskItem = ({ task, onToggleDone, onDelete }) => {
    const { id, title, description, priority, done, createdAt } = task;

    const getPriorityColor = () => {
        switch (priority) {
            case 'High': return 'high';
            case 'Medium': return 'medium';
            default: return 'low';
        }
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    return (
        <div className={`task-item ${done ? 'done' : ''} priority-${getPriorityColor()}`}>
            <div className="task-checkbox" onClick={() => onToggleDone(id)}>
                <div className={`checkbox ${done ? 'checked' : ''}`}>
                    {done && (
                        <svg viewBox="0 0 24 24" width="16" height="16">
                            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" fill="currentColor" />
                        </svg>
                    )}
                </div>
            </div>

            <div className="task-content">
                <div className="task-header">
                    <h4 className={`task-title ${done ? 'strikethrough' : ''}`}>
                        {title}
                    </h4>
                    <div className="task-actions">
                        <button
                            className={`status-btn ${done ? 'btn-undo' : 'btn-done'}`}
                            onClick={() => onToggleDone(id)}
                            title={done ? 'Mark as not done' : 'Mark as done'}
                        >
                            {done ? 'Undo' : 'Done'}
                        </button>
                        <button
                            className="delete-btn"
                            onClick={() => onDelete(id)}
                            title="Delete task"
                        >
                            <svg viewBox="0 0 24 24" width="18" height="18">
                                <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" fill="currentColor" />
                            </svg>
                        </button>
                    </div>
                </div>

                <p className={`task-description ${done ? 'faded' : ''}`}>
                    {description}
                </p>

                <div className="task-footer">
                    <div className="task-meta">
                        <span className={`priority-badge priority-${getPriorityColor()}`}>
                            {priority} Priority
                        </span>
                        <span className="task-date">
                            {formatDate(createdAt)}
                        </span>
                    </div>
                    <div className="task-status">
                        {done ? (
                            <span className="status-completed">
                                <svg viewBox="0 0 24 24" width="14" height="14">
                                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" fill="currentColor" />
                                </svg>
                                Completed
                            </span>
                        ) : (
                            <span className="status-pending">
                                <svg viewBox="0 0 24 24" width="14" height="14">
                                    <circle cx="12" cy="12" r="10" fill="currentColor" />
                                </svg>
                                Pending
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TaskItem;
