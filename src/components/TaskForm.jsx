import { useState } from 'react';
import './TaskForm.css';

const TaskForm = ({ onAddTask }) => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        priority: 'Medium',
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));
        // Clear error for this field when user starts typing
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: '',
            }));
        }
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.title.trim()) {
            newErrors.title = 'Title is required';
        } else if (formData.title.trim().length < 3) {
            newErrors.title = 'Title must be at least 3 characters';
        }

        if (!formData.description.trim()) {
            newErrors.description = 'Description is required';
        }

        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const validationErrors = validateForm();

        if (Object.keys(validationErrors).length === 0) {
            // Create new task object
            const newTask = {
                title: formData.title.trim(),
                description: formData.description.trim(),
                priority: formData.priority,
                done: false,
            };

            // Call parent function to add task
            onAddTask(newTask);

            // Reset form
            setFormData({
                title: '',
                description: '',
                priority: 'Medium',
            });
            setErrors({});
        } else {
            setErrors(validationErrors);
        }
    };

    const handleKeyPress = (e) => {
        if (e.ctrlKey && e.key === 'Enter') {
            handleSubmit(e);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="task-form" onKeyDown={handleKeyPress}>
            <div className="form-header">
                <h3>Add New Task</h3>
                <small className="form-hint">Press Ctrl + Enter to submit</small>
            </div>

            <div className="form-group">
                <label htmlFor="title">
                    Task Title <span className="required">*</span>
                </label>
                <input
                    type="text"
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    className={`form-input ${errors.title ? 'error' : ''}`}
                    placeholder="Enter task title"
                    autoComplete="off"
                />
                {errors.title && <span className="error-message">{errors.title}</span>}
            </div>

            <div className="form-group">
                <label htmlFor="description">
                    Description <span className="required">*</span>
                </label>
                <textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    className={`form-textarea ${errors.description ? 'error' : ''}`}
                    placeholder="Describe your task..."
                    rows="3"
                />
                {errors.description && (
                    <span className="error-message">{errors.description}</span>
                )}
            </div>

            <div className="form-group">
                <label htmlFor="priority">Priority</label>
                <select
                    id="priority"
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                    className="form-select"
                >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                </select>
            </div>

            <div className="priority-indicators">
                <div className="priority-option">
                    <span className="priority-dot low"></span>
                    <span>Low</span>
                </div>
                <div className="priority-option">
                    <span className="priority-dot medium"></span>
                    <span>Medium</span>
                </div>
                <div className="priority-option">
                    <span className="priority-dot high"></span>
                    <span>High</span>
                </div>
            </div>

            <button type="submit" className="submit-btn">
                <span className="btn-icon">+</span>
                Add Task
            </button>
        </form>
    );
};

export default TaskForm;
