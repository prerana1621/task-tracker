import TaskItem from "./TaskItem";

const TaskList = ({ tasks, onDelete, onToggleComplete }) => {
  if (tasks.length === 0) {
    return (
      <p style={{ textAlign: "center", color: "#666" }}>
        No tasks found. Create one above!
      </p>
    );
  }

  return (
    <div>
      {tasks.map((task) => (
        <TaskItem
          key={task._id}
          task={task}
          onDelete={onDelete}
          onToggleComplete={onToggleComplete}
        />
      ))}
    </div>
  );
};

export default TaskList;
