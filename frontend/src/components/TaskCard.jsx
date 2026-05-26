import {
  CalendarClock,
  CheckCircle2,
  Circle,
  Edit3,
  MoreVertical,
  Trash2
} from 'lucide-react';

const formatDate = (date) => {
  if (!date) return 'No due date';
  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  }).format(new Date(date));
};

const TaskCard = ({ task, onDelete, onEdit, onToggle }) => {
  const isCompleted = task.status === 'completed';

  return (
    <article className={`task-card ${isCompleted ? 'is-completed' : ''}`}>
      <div className="task-card-header">
        <button
          className="icon-button status-toggle"
          type="button"
          onClick={() => onToggle(task)}
          title={isCompleted ? 'Mark as pending' : 'Mark as completed'}
          aria-label={isCompleted ? 'Mark as pending' : 'Mark as completed'}
        >
          {isCompleted ? <CheckCircle2 size={22} /> : <Circle size={22} />}
        </button>
        <div>
          <h3>{task.title}</h3>
          <div className="task-meta">
            <span className={`priority-pill priority-${task.priority}`}>{task.priority}</span>
            <span className="due-date">
              <CalendarClock size={15} /> {formatDate(task.dueDate)}
            </span>
          </div>
        </div>
        <MoreVertical className="muted-icon" size={18} aria-hidden="true" />
      </div>

      {task.description && <p className="task-description">{task.description}</p>}

      <div className="task-card-footer">
        <span className={`status-badge ${task.status}`}>{task.status}</span>
        <div className="task-actions">
          <button
            className="icon-button"
            type="button"
            onClick={() => onEdit(task)}
            title="Edit task"
            aria-label="Edit task"
          >
            <Edit3 size={18} />
          </button>
          <button
            className="icon-button danger"
            type="button"
            onClick={() => onDelete(task._id)}
            title="Delete task"
            aria-label="Delete task"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </article>
  );
};

export default TaskCard;
