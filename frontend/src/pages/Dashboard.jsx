import {
  CheckCircle2,
  Clock3,
  KanbanSquare,
  ListFilter,
  LogOut,
  Search,
  Sparkles
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import api from '../api/client.js';
import EmptyState from '../components/EmptyState.jsx';
import Pagination from '../components/Pagination.jsx';
import TaskCard from '../components/TaskCard.jsx';
import TaskForm from '../components/TaskForm.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const defaultPagination = { page: 1, pages: 1, total: 0, limit: 6 };

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [summary, setSummary] = useState({ total: 0, pending: 0, completed: 0 });
  const [pagination, setPagination] = useState(defaultPagination);
  const [filters, setFilters] = useState({ search: '', status: 'all', priority: 'all' });
  const [activeTask, setActiveTask] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const hasFilters = useMemo(
    () => Boolean(filters.search || filters.status !== 'all' || filters.priority !== 'all'),
    [filters]
  );

  const fetchTasks = async (page = pagination.page) => {
    try {
      setIsLoading(true);
      setError('');
      const params = {
        page,
        limit: pagination.limit,
        search: filters.search || undefined,
        status: filters.status === 'all' ? undefined : filters.status,
        priority: filters.priority === 'all' ? undefined : filters.priority
      };

      const { data } = await api.get('/tasks', { params });
      setTasks(data.tasks);
      setPagination(data.pagination);
      setSummary(data.summary);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load tasks.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchTasks(1);
    }, 250);

    return () => clearTimeout(timer);
  }, [filters.search, filters.status, filters.priority]);

  const handleFilterChange = (event) => {
    const { name, value } = event.target;
    setFilters((current) => ({ ...current, [name]: value }));
  };

  const handleSubmitTask = async (payload) => {
    try {
      setIsSubmitting(true);
      if (activeTask) {
        await api.put(`/tasks/${activeTask._id}`, payload);
        setActiveTask(null);
      } else {
        await api.post('/tasks', payload);
      }
      await fetchTasks(activeTask ? pagination.page : 1);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to save task.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteTask = async (taskId) => {
    const confirmed = window.confirm('Delete this task permanently?');
    if (!confirmed) return;

    try {
      await api.delete(`/tasks/${taskId}`);
      await fetchTasks(tasks.length === 1 && pagination.page > 1 ? pagination.page - 1 : pagination.page);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to delete task.');
    }
  };

  const handleToggleTask = async (task) => {
    try {
      await api.put(`/tasks/${task._id}`, {
        status: task.status === 'completed' ? 'pending' : 'completed'
      });
      await fetchTasks(pagination.page);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to update task status.');
    }
  };

  const completionRate = summary.total ? Math.round((summary.completed / summary.total) * 100) : 0;

  return (
    <main className="dashboard-shell">
      <header className="app-header">
        <div className="brand-mark compact">
          <KanbanSquare size={26} />
          <span>TaskFlow</span>
        </div>
        <div className="header-actions">
          <span className="user-chip">{user?.name}</span>
          <button className="ghost-button" type="button" onClick={logout}>
            <LogOut size={18} /> Logout
          </button>
        </div>
      </header>

      <section className="dashboard-intro">
        <div>
          <p className="eyebrow">
            <Sparkles size={16} /> Personal workspace
          </p>
          <h1>Plan, track, and finish tasks without losing the details.</h1>
        </div>
        <div className="progress-panel">
          <span>{completionRate}%</span>
          <p>completion rate</p>
        </div>
      </section>

      <section className="stats-grid" aria-label="Task summary">
        <div className="stat-card">
          <KanbanSquare size={22} />
          <span>{summary.total}</span>
          <p>Total tasks</p>
        </div>
        <div className="stat-card">
          <Clock3 size={22} />
          <span>{summary.pending}</span>
          <p>Pending</p>
        </div>
        <div className="stat-card">
          <CheckCircle2 size={22} />
          <span>{summary.completed}</span>
          <p>Completed</p>
        </div>
      </section>

      <section className="workspace-grid">
        <TaskForm
          activeTask={activeTask}
          onCancelEdit={() => setActiveTask(null)}
          onSubmit={handleSubmitTask}
          isSubmitting={isSubmitting}
        />

        <div className="task-list-panel">
          <div className="list-toolbar">
            <div className="section-title">
              <ListFilter size={20} />
              <h2>Your tasks</h2>
            </div>
            <div className="filter-row">
              <label className="search-field">
                <Search size={17} />
                <input
                  name="search"
                  value={filters.search}
                  onChange={handleFilterChange}
                  placeholder="Search tasks"
                />
              </label>
              <select name="status" value={filters.status} onChange={handleFilterChange}>
                <option value="all">All status</option>
                <option value="pending">Pending</option>
                <option value="completed">Completed</option>
              </select>
              <select name="priority" value={filters.priority} onChange={handleFilterChange}>
                <option value="all">All priority</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>
          </div>

          {error && <p className="form-alert">{error}</p>}

          {isLoading ? (
            <div className="loading-grid" aria-label="Loading tasks">
              <span />
              <span />
              <span />
            </div>
          ) : tasks.length ? (
            <>
              <div className="task-grid">
                {tasks.map((task) => (
                  <TaskCard
                    key={task._id}
                    task={task}
                    onDelete={handleDeleteTask}
                    onEdit={setActiveTask}
                    onToggle={handleToggleTask}
                  />
                ))}
              </div>
              <Pagination pagination={pagination} onPageChange={fetchTasks} />
            </>
          ) : (
            <EmptyState hasFilters={hasFilters} />
          )}
        </div>
      </section>
    </main>
  );
};

export default Dashboard;
