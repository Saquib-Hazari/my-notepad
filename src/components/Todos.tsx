import { useEffect, useMemo, useRef, useState } from "react";
import type { FormEvent } from "react";
import { FaArrowTurnDown, FaChevronDown, FaXmark } from "react-icons/fa6";
import { createTodoId, loadTodos, saveTodos } from "../lib/todo-storage";
import type { Todo } from "../lib/todo-storage";
import TodoItem from "./TodoItem";

const MAX_TODO_LENGTH = 120;

const Todos = () => {
  const [todos, setTodos] = useState<Todo[]>(loadTodos);
  const [inputValue, setInputValue] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  const completedCount = useMemo(
    () => todos.filter((todo) => todo.completed).length,
    [todos],
  );

  const resetForm = () => {
    setInputValue("");
    setEditingId(null);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = inputValue.trim();
    if (!text) return;

    if (editingId) {
      setTodos((currentTodos) =>
        currentTodos.map((todo) =>
          todo.id === editingId ? { ...todo, text } : todo,
        ),
      );
    } else {
      setTodos((currentTodos) => [
        ...currentTodos,
        { id: createTodoId(), text, completed: false },
      ]);
    }

    resetForm();
  };

  const startEditing = (todo: Todo) => {
    setEditingId(todo.id);
    setInputValue(todo.text);
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  const toggleTodo = (id: string) => {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const deleteTodo = (id: string) => {
    setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== id));
    if (editingId === id) resetForm();
  };

  const clearTodos = () => {
    if (todos.length === 0 || !window.confirm("Clear all of your todos?")) return;

    setTodos([]);
    resetForm();
  };

  const status = todos.length
    ? `${todos.length} ${todos.length === 1 ? "task" : "tasks"} · ${completedCount} done`
    : "Nothing planned today";
  const isEditing = editingId !== null;

  return (
    <section
      className={`todo-card${todos.length ? " has-todos" : " is-empty"}`}
      aria-label="Todo list"
    >
      <form className="todo-form" onSubmit={handleSubmit}>
        <label className="sr-only" htmlFor="todo-input">
          Add a todo
        </label>
        <input
          ref={inputRef}
          id="todo-input"
          type="text"
          value={inputValue}
          onChange={(event) => setInputValue(event.target.value)}
          placeholder="Add a todo..."
          maxLength={MAX_TODO_LENGTH}
        />
        <button
          className="add-button"
          type="submit"
          aria-label={isEditing ? "Save todo" : "Add todo"}
        >
          <span>{isEditing ? "Save" : "Enter"}</span>
          <FaArrowTurnDown aria-hidden="true" />
        </button>
        {isEditing && (
          <button
            className="cancel-button"
            type="button"
            onClick={resetForm}
            aria-label="Cancel edit"
          >
            <FaXmark aria-hidden="true" />
          </button>
        )}
      </form>

      <p className="todo-status" aria-live="polite">
        {status}
      </p>

      {todos.length > 0 && (
        <div className="todo-scroll-region" tabIndex={0} aria-label="Todo items">
          <ul className="todo-list">
            {todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onDelete={deleteTodo}
                onEdit={startEditing}
                onToggle={toggleTodo}
              />
            ))}
          </ul>
        </div>
      )}

      {todos.length > 5 && (
        <div className="scroll-cue" aria-hidden="true">
          <FaChevronDown />
          <span>Scroll for more</span>
        </div>
      )}

      {todos.length > 0 && (
        <button className="clear-button" type="button" onClick={clearTodos}>
          Clear all
        </button>
      )}
    </section>
  );
};

export default Todos;
