import { FaCheck, FaPen, FaTrash } from "react-icons/fa6";
import type { Todo } from "../lib/todo-storage";

type TodoItemProps = {
  todo: Todo;
  onDelete: (id: string) => void;
  onEdit: (todo: Todo) => void;
  onToggle: (id: string) => void;
};

const TodoItem = ({ todo, onDelete, onEdit, onToggle }: TodoItemProps) => {
  const completionLabel = todo.completed
    ? `Mark ${todo.text} as incomplete`
    : `Mark ${todo.text} as complete`;

  return (
    <li className="todo-item">
      <button
        className={`complete-button${todo.completed ? " is-complete" : ""}`}
        type="button"
        onClick={() => onToggle(todo.id)}
        aria-label={completionLabel}
      >
        {todo.completed && <FaCheck aria-hidden="true" />}
      </button>

      <span className={`todo-text${todo.completed ? " is-complete" : ""}`}>
        {todo.text}
      </span>

      <div className="todo-actions">
        <button
          className="edit-button"
          type="button"
          onClick={() => onEdit(todo)}
          aria-label={`Edit ${todo.text}`}
        >
          <FaPen aria-hidden="true" />
          <span>Edit</span>
        </button>
        <button
          className="delete-button"
          type="button"
          onClick={() => onDelete(todo.id)}
          aria-label={`Delete ${todo.text}`}
        >
          <FaTrash aria-hidden="true" />
          <span>Delete</span>
        </button>
      </div>
    </li>
  );
};

export default TodoItem;
