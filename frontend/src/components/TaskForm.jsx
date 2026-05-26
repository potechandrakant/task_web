import { CalendarDays, ListPlus, Save } from 'lucide-react';
import { useEffect, useState } from 'react';

const initialForm = {
  title: '',
  description: '',
  priority: 'medium',
  status: 'pending',
  dueDate: ''
};

const formatDateForInput = (value) => {
  if (!value) return '';
  return new Date(value).toISOString().slice(0, 10);
};

const TaskForm = ({ activeTask, onCancelEdit, onSubmit, isSubmitting }) => {
  const [form, setForm] = useState(initialForm);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (activeTask) {
      setForm({
        title: activeTask.title,
        description: activeTask.description || '',
        priority: activeTask.priority,
        status: activeTask.status,
        dueDate: formatDateForInput(activeTask.dueDate)
      });
    } else {
      setForm(initialForm);
    }
    setFormError('');
  }, [activeTask]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.title.trim()) {
      setFormError('Please enter a task title.');
      return;
    }

    setFormError('');
    await onSubmit({
      ...form,
      title: form.title.trim(),
      description: form.description.trim()
    });

    if (!activeTask) {
      setForm(initialForm);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="section-title">
        {activeTask ? <Save size={20} /> : <ListPlus size={20} />}
        <h2>{activeTask ? 'Edit task' : 'Add task'}</h2>
      </div>

      {formError && <p className="form-alert">{formError}</p>}

      <label>
        Title
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          maxLength="120"
          placeholder="Prepare weekly internship update"
        />
      </label>

      <label>
        Description
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          rows="4"
          maxLength="800"
          placeholder="Add details, blockers, links, or notes..."
        />
      </label>

      <div className="form-grid">
        <label>
          Priority
          <select name="priority" value={form.priority} onChange={handleChange}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </label>
        <label>
          Status
          <select name="status" value={form.status} onChange={handleChange}>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
        </label>
      </div>

      <label>
        <span className="label-with-icon">
          <CalendarDays size={16} /> Due date
        </span>
        <input name="dueDate" type="date" value={form.dueDate} onChange={handleChange} />
      </label>

      <div className="form-actions">
        {activeTask && (
          <button type="button" className="ghost-button" onClick={onCancelEdit}>
            Cancel
          </button>
        )}
        <button type="submit" className="primary-button" disabled={isSubmitting}>
          {activeTask ? 'Save changes' : 'Create task'}
        </button>
      </div>
    </form>
  );
};

export default TaskForm;
