
import { useEffect, useState } from "react";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask
} from "./services/api";
import {
  LayoutDashboard,
  Plus,
  Search,
  Trash2,
  Pencil,
  CheckCircle2,
  Clock,
  ListTodo
} from "lucide-react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "Medium",
    status: "Pending",
    dueDate: ""
  });

  const fetchTasks = async () => {
    try {
      const response = await getTasks();
      setTasks(response.data);
      setError("");
    } catch {
      setError("Unable to load tasks. Please check your backend.");
    } finally {
      setLoading(false);
    }
  };

 useEffect(() => {
  let cancelled = false;

  getTasks()
    .then((response) => {
      if (!cancelled) {
        setTasks(response.data);
        setError("");
      }
    })
    .catch(() => {
      if (!cancelled) {
        setError("Unable to load tasks. Please check your backend.");
      }
    })
    .finally(() => {
      if (!cancelled) {
        setLoading(false);
      }
    });

  return () => {
    cancelled = true;
  };
}, []);

  const resetForm = () => {
    setForm({
      title: "",
      description: "",
      priority: "Medium",
      status: "Pending",
      dueDate: ""
    });
    setEditingId(null);
    setShowForm(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title.trim()) {
      setError("Please enter a task title.");
      return;
    }

    try {
      const taskData = {
        ...form,
        dueDate: form.dueDate || null
      };

      if (editingId) {
        await updateTask(editingId, taskData);
      } else {
        await createTask(taskData);
      }

      resetForm();
      await fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save task.");
    }
  };

  const handleEdit = (task) => {
    setEditingId(task._id);
    setForm({
      title: task.title,
      description: task.description || "",
      priority: task.priority,
      status: task.status,
      dueDate: task.dueDate
        ? task.dueDate.substring(0, 10)
        : ""
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    try {
      await deleteTask(id);
      await fetchTasks();
    } catch {
      setError("Unable to delete task.");
    }
  };


const filteredTasks = tasks.filter((task) => {
  const matchesSearch = task.title
    .toLowerCase()
    .includes(search.toLowerCase());

  const matchesStatus =
    statusFilter === "All" || task.status === statusFilter;

  const matchesPriority =
    priorityFilter === "All" || task.priority === priorityFilter;

  return matchesSearch && matchesStatus && matchesPriority;
});

// Task statistics
const completed = tasks.filter(
  (task) => task.status === "Completed"
).length;

const inProgress = tasks.filter(
  (task) => task.status === "In Progress"
).length;

const pending = tasks.filter(
  (task) => task.status === "Pending"
).length;

  return (
    <div className="app">
      <aside className="sidebar">
        <h2 className="logo">TaskFlow<span>.</span></h2>

        <div className="nav-item active">
          <LayoutDashboard size={19} />
          Dashboard
        </div>

        <div className="sidebar-bottom">
          <p>SMART TASK MANAGEMENT</p>
          <span>Stay organized. Get things done.</span>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <p className="eyebrow">WORKSPACE / OVERVIEW</p>
            <h1>Dashboard</h1>
          </div>

          <button
            className="primary-btn"
            onClick={() => {
              resetForm();
              setShowForm(true);
            }}
          >
            <Plus size={18} />
            Add New Task
          </button>
        </header>

        {error && (
          <div className="error-message">{error}</div>
        )}

        <section className="welcome">
          <div>
            <p className="eyebrow">YOUR PRODUCTIVITY SPACE</p>
            <h2>Make today count.</h2>
            <p>Organize your work and keep moving forward.</p>
          </div>
          <ListTodo size={65} />
        </section>

        <section className="stats">
          <div className="stat-card">
            <div className="stat-icon purple">
              <ListTodo />
            </div>
            <p>Total Tasks</p>
            <h2>{tasks.length}</h2>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">
              <CheckCircle2 />
            </div>
            <p>Completed</p>
            <h2>{completed}</h2>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">
              <Clock />
            </div>
            <p>In Progress</p>
            <h2>{inProgress}</h2>
          </div>

          <div className="stat-card">
            <div className="stat-icon blue">
              <Clock />
            </div>
            <p>Pending</p>
            <h2>{pending}</h2>
          </div>
        </section>

        <section className="tasks-section">
          <div className="section-heading">
            <div>
              <h2>My Tasks</h2>
              <p>Manage and track your daily activities.</p>
            </div>

            <div className="filter-controls">
  <div className="search-box">
    <Search size={18} />
    <input
      type="text"
      placeholder="Search tasks..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  </div>

  <select
    value={statusFilter}
    onChange={(e) => setStatusFilter(e.target.value)}
  >
    <option value="All">All Status</option>
    <option value="Pending">Pending</option>
    <option value="In Progress">In Progress</option>
    <option value="Completed">Completed</option>
  </select>

  <select
    value={priorityFilter}
    onChange={(e) => setPriorityFilter(e.target.value)}
  >
    <option value="All">All Priorities</option>
    <option value="Low">Low</option>
    <option value="Medium">Medium</option>
    <option value="High">High</option>
  </select>
</div>
          </div>

          {showForm && (
            <form className="task-form" onSubmit={handleSubmit}>
              <h3>{editingId ? "Edit Task" : "Create New Task"}</h3>

              <label>Task Title *</label>
              <input
                type="text"
                maxLength="100"
                required
                placeholder="Enter task title"
                value={form.title}
                onChange={(e) =>
                  setForm({ ...form, title: e.target.value })
                }
              />

              <label>Description</label>
              <textarea
                placeholder="Add task details..."
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
              />

              <div className="form-row">
                <div>
                  <label>Priority</label>
                  <select
                    value={form.priority}
                    onChange={(e) =>
                      setForm({ ...form, priority: e.target.value })
                    }
                  >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </select>
                </div>

                <div>
                  <label>Status</label>
                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm({ ...form, status: e.target.value })
                    }
                  >
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                  </select>
                </div>

                <div>
                  <label>Due Date</label>
                  <input
                    type="date"
                    value={form.dueDate}
                    onChange={(e) =>
                      setForm({ ...form, dueDate: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="form-actions">
                <button type="button" className="cancel-btn" onClick={resetForm}>
                  Cancel
                </button>
                <button type="submit" className="primary-btn">
                  {editingId ? "Update Task" : "Create Task"}
                </button>
              </div>
            </form>
          )}

          {loading ? (
            <p className="empty-state">Loading tasks...</p>
          ) : filteredTasks.length === 0 ? (
            <div className="empty-state">
              <ListTodo size={42} />
              <h3>No tasks found</h3>
              <p>Create a task to get started.</p>
            </div>
          ) : (
            <div className="task-list">
              {filteredTasks.map((task) => (
                <article className="task-card" key={task._id}>
                  <div className="task-info">
                    <h3>{task.title}</h3>
                    <p>{task.description || "No description provided."}</p>
                    <div className="task-meta">
                      <span className={`priority ${task.priority.toLowerCase()}`}>
                        {task.priority} Priority
                      </span>
                      <span className={`status ${task.status.toLowerCase().replace(" ", "-")}`}>
                        {task.status}
                      </span>
                      {task.dueDate && (
                        <span className="due-date">
                          Due: {new Date(task.dueDate).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="task-actions">
                    <button onClick={() => handleEdit(task)} title="Edit task">
                      <Pencil size={17} />
                    </button>
                    <button
                      onClick={() => handleDelete(task._id)}
                      title="Delete task"
                      className="delete-btn"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
