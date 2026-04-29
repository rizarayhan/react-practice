import { useEffect, useState } from "react";

const TodoApp = () => {
  const [todos, setTodos] = useState(() => {
    return JSON.parse(localStorage.getItem("todos")) || [];
  });

  const [text, setText] = useState("");

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const handleAddTodo = () => {
    if (!text.trim()) return;

    const newTodo = {
      id: Date.now(),
      text: text.trim(),
      isCompleted: false,
    };
    setTodos([...todos, newTodo]);
    setText("");
  };

  const handleToggleTodo = (id) => {
    const updatedTodo = todos.map((todo) =>
      todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo,
    );
    setTodos(updatedTodo);
  };

  const handleDeleteTodo = (id) => {
    const filteredTodo = todos.filter((todo) => todo.id !== id);
    setTodos(filteredTodo);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleAddTodo();
    }
  };

  return (
    <div>
      <h1>Todo App</h1>
      <div>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type your todo"
          onKeyDown={handleKeyDown}
        />
        <button disabled={!text.trim()} onClick={handleAddTodo}>
          Add
        </button>

        {todos.length === 0 ? (
          <p>No todos yet</p>
        ) : (
          <ul>
            {todos.map((todo) => (
              <li key={todo.id}>
                <input
                  type="checkbox"
                  checked={todo.isCompleted}
                  onChange={() => handleToggleTodo(todo.id)}
                />
                <span
                  style={{
                    textDecoration: todo.isCompleted ? "line-through" : "none",
                    margin: "10px",
                  }}
                >
                  {todo.text}
                </span>

                <button onClick={() => handleDeleteTodo(todo.id)}>
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default TodoApp;
