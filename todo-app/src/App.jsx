import React, { useEffect, useMemo, useState } from "react";
import "./App.css";

const STORAGE_KEY = "simple-react-todos";

function createTodo(text) {
  return {
    id: crypto.randomUUID(),
    text: text.trim(),
    completed: false,
    createdAt: Date.now(),
  };
}

export default function App() {
  const [todos, setTodos] = useState(() => {
    try {
      const savedTodos = localStorage.getItem(STORAGE_KEY);
      return savedTodos ? JSON.parse(savedTodos) : [];
    } catch {
      return [];
    }
  });

  const [task, setTask] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const filteredTodos = useMemo(() => {
    if (filter === "active") return todos.filter((todo) => !todo.completed);
    if (filter === "completed") return todos.filter((todo) => todo.completed);
    return todos;
  }, [todos, filter]);

  const remainingTasks = todos.filter((todo) => !todo.completed).length;

  function handleSubmit(event) {
    event.preventDefault();
    if (!task.trim()) return;
    setTodos((currentTodos) => [createTodo(task), ...currentTodos]);
    setTask("");
  }

  function toggleTodo(id) {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  function deleteTodo(id) {
    setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== id));
  }

  function clearCompleted() {
    setTodos((currentTodos) => currentTodos.filter((todo) => !todo.completed));
  }

  return (
    <main className="app">
      <section className="todo-card">
        <div className="brand-bar">
          <div className="logo-circle">✓</div>
          <h2>My Todo List</h2>
        </div>

        <header className="header">
          <p className="eyebrow">Plan your day</p>
          <h1>Welcome to Your Tasks!</h1>
          <div className="divider" />
          <p className="subtitle">
            Organize your work with a simple and cozy todo app.
          </p>
        </header>

        <form className="todo-form" onSubmit={handleSubmit}>
          <input
            value={task}
            onChange={(event) => setTask(event.target.value)}
            placeholder="Add a new task..."
          />
          <button type="submit">Add Task</button>
        </form>

        <div className="toolbar">
          <p>
            <strong>{remainingTasks}</strong> task{remainingTasks === 1 ? "" : "s"} left
          </p>

          <div className="filters">
            {['all', 'active', 'completed'].map((item) => (
              <button
                key={item}
                className={filter === item ? "active" : ""}
                onClick={() => setFilter(item)}
              >
                {item === 'completed' ? 'Done' : item}
              </button>
            ))}
          </div>
        </div>

        <ul className="todo-list">
          {filteredTodos.map((todo) => (
            <li key={todo.id} className={todo.completed ? "completed" : ""}>
              <label>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                />
                <span>{todo.text}</span>
              </label>

              <button className="delete-button" onClick={() => deleteTodo(todo.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>

        {filteredTodos.length === 0 && <p className="empty-message">No tasks to show.</p>}

        {todos.some((todo) => todo.completed) && (
          <button className="clear-button" onClick={clearCompleted}>
            Clear completed
          </button>
        )}
      </section>
    </main>
  );
}
