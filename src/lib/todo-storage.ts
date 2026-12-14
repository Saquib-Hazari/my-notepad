export type Todo = {
  id: string;
  text: string;
  completed: boolean;
};

const STORAGE_KEY = "my-notepad-todos";

const isTodo = (value: unknown): value is Todo => {
  if (!value || typeof value !== "object") return false;

  const todo = value as Todo;
  return (
    typeof todo.id === "string" &&
    typeof todo.text === "string" &&
    typeof todo.completed === "boolean"
  );
};

export const loadTodos = (): Todo[] => {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    if (!value) return [];

    const parsed: unknown = JSON.parse(value);
    return Array.isArray(parsed) ? parsed.filter(isTodo) : [];
  } catch {
    return [];
  }
};

export const saveTodos = (todos: Todo[]) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch {
    // The app continues to work for this session if browser storage is unavailable.
  }
};

export const createTodoId = () => {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
};
