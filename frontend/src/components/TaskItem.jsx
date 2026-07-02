const TaskItem = ({ task, onDelete, onToggleComplete }) => {
  return (
    <div className="task-card"
      style={{
        padding: "1rem",
        marginBottom: "1rem",
        borderRadius: "8px",
        borderLeft: task.completed ? "5px solid #28a745" : "5px solid #ffc107",
        boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        <div>
          <h4
            style={{
              textDecoration: task.completed ? "line-through" : "none",
              color: task.completed ? "#6c757d" : "inherit",
            }}
          >
            {task.title}
          </h4>
          {task.description && (
            <p
              style={{ fontSize: "0.9rem", color: task.completed ? "#6c757d" : "inherit", opacity: task.completed ? 1 : 0.8,  marginTop: "0.5rem" }}
            >
              {task.description}
            </p>
          )}
        </div>

        <div style={{ display: "flex", gap: "0.5rem" }}>
          <button
            onClick={() => onToggleComplete(task._id, task.completed)}
            style={{
              padding: "0.4rem 0.8rem",
              cursor: "pointer",
              background: task.completed ? "#6c757d" : "#28a745",
              color: "white",
              border: "none",
              borderRadius: "4px",
            }}
          >
            {task.completed ? "Undo" : "Complete"}
          </button>

          <button
            onClick={() => onDelete(task._id)}
            style={{
              padding: "0.4rem 0.8rem",
              cursor: "pointer",
              background: "#dc3545",
              color: "white",
              border: "none",
              borderRadius: "4px",
            }}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;
