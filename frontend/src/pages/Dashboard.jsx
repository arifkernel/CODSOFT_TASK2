import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import ImageUpload from "../components/ImageUpload";

const Dashboard = () => {
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [filter, setFilter] = useState("all");
    const [editingId, setEditingId] = useState(null);
    const [error, setError] = useState("");

    const { logout } = useAuth();
    const navigate = useNavigate();

    // Fetch tasks
    const fetchTasks = async () => {
        try {
            const response = await api.get("/tasks");
            setTasks(response.data);
        } catch (err) {
            if (err.response?.status === 401) {
                logout();
                navigate("/login");
            } else {
                setError("Failed to fetch tasks");
            }
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    // Create or update task
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!title.trim()) {
            setError("Task title is required");
            return;
        }

        try {
            if (editingId) {
                await api.put(`/tasks/${editingId}`, {
                    title,
                    description
                });
            } else {
                await api.post("/tasks", {
                    title,
                    description
                });
            }

            setTitle("");
            setDescription("");
            setEditingId(null);
            fetchTasks();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to save task"
            );
        }
    };

    // Edit task
    const editTask = (task) => {
        setTitle(task.title);
        setDescription(task.description || "");
        setEditingId(task._id);
    };

    // Delete task
    const deleteTask = async (id) => {
        if (!window.confirm("Delete this task?")) return;

        try {
            await api.delete(`/tasks/${id}`);

            if (editingId === id) {
                setEditingId(null);
                setTitle("");
                setDescription("");
            }

            fetchTasks();
        } catch (err) {
            setError("Failed to delete task");
        }
    };

    // Toggle task completion
    const toggleTask = async (task) => {
        try {
            await api.put(`/tasks/${task._id}`, {
                completed: !task.completed
            });

            fetchTasks();
        } catch (err) {
            setError("Failed to update task");
        }
    };

    // Filter tasks
    const filteredTasks = tasks.filter((task) => {
        if (filter === "completed") return task.completed;
        if (filter === "pending") return !task.completed;
        return true;
    });

    // Logout
    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <div className="dashboard">
            <ImageUpload />

            <header className="dashboard-header">
                <h1>Task Manager</h1>

                <button
                    className="logout-btn"
                    onClick={handleLogout}
                >
                    Logout
                </button>
            </header>

            {error && (
                <p className="error-message">{error}</p>
            )}

            <div className="stats">
                <div className="stat-card">
                    <h3>Total Tasks</h3>
                    <p>{tasks.length}</p>
                </div>

                <div className="stat-card">
                    <h3>Completed</h3>
                    <p>
                        {tasks.filter(t => t.completed).length}
                    </p>
                </div>

                <div className="stat-card">
                    <h3>Pending</h3>
                    <p>
                        {tasks.filter(t => !t.completed).length}
                    </p>
                </div>
            </div>

            <form
                className="task-form"
                onSubmit={handleSubmit}
            >
                <h2>
                    {editingId ? "Edit Task" : "Add New Task"}
                </h2>

                <input
                    type="text"
                    placeholder="Task title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <textarea
                    placeholder="Task description"
                    value={description}
                    onChange={(e) =>
                        setDescription(e.target.value)
                    }
                />

                <button type="submit">
                    {editingId ? "Update Task" : "Add Task"}
                </button>

                {editingId && (
                    <button
                        type="button"
                        onClick={() => {
                            setEditingId(null);
                            setTitle("");
                            setDescription("");
                        }}
                    >
                        Cancel
                    </button>
                )}
            </form>

            <div className="filters">
                <button onClick={() => setFilter("all")}>
                    All
                </button>

                <button onClick={() => setFilter("pending")}>
                    Pending
                </button>

                <button onClick={() => setFilter("completed")}>
                    Completed
                </button>
            </div>

            <div className="task-list">

                {filteredTasks.length === 0 && (
                    <p>No tasks found.</p>
                )}

                {filteredTasks.map((task) => (
                    <div
                        key={task._id}
                        className={`task-card ${
                            task.completed ? "completed" : ""
                        }`}
                    >
                        <h3>{task.title}</h3>
                        <p>{task.description}</p>

                        <span>
                            {task.completed
                                ? "Completed"
                                : "Pending"}
                        </span>

                        <div className="task-actions">

                            <button
                                onClick={() => toggleTask(task)}
                            >
                                {task.completed
                                    ? "Undo"
                                    : "Complete"}
                            </button>

                            <button
                                onClick={() => editTask(task)}
                            >
                                Edit
                            </button>

                            <button
                                className="delete-btn"
                                onClick={() =>
                                    deleteTask(task._id)
                                }
                            >
                                Delete
                            </button>

                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Dashboard;