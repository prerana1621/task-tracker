import { useState } from "react";
import axios from "axios";

const TaskForm = ({ onTaskAdded }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault(); 
    setError("");

    if (!title.trim()) {
      setError("Title is required to create a task.");
      return;
    }

    try {
      const response = await axios.post("https://task-tracker-backend-xtjl.onrender.com/api/tasks", {
        title,
        description,
      });

      onTaskAdded(response.data);
      setTitle("");
      setDescription("");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Something went wrong connecting to the server.",
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        marginBottom: "2rem",
        padding: "1.5rem",
        borderRadius: "8px",
        border: "1px solid #eee",
      }}
    >
      <h3 style={{ marginBottom: "1rem" }}>Add a New Task</h3>

      {error && (
        <p
          style={{ color: "#dc3545", marginBottom: "1rem", fontSize: "0.9rem" }}
        >
          {error}
        </p>
      )}

      <div style={{ marginBottom: "1rem" }}>
        <input
          type="text"
          placeholder="Task Title (required)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{
            width: "100%",
            padding: "0.75rem",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
        />
      </div>

      <div style={{ marginBottom: "1rem" }}>
        <textarea
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{
            width: "100%",
            padding: "0.75rem",
            borderRadius: "4px",
            border: "1px solid #ccc",
            minHeight: "80px",
          }}
        />
      </div>

      <button
        type="submit"
        style={{
          padding: "0.75rem 1.5rem",
          background: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        Save Task
      </button>
    </form>
  );
};

export default TaskForm;
