import { useTodos } from "./hooks/useTodos";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./App.css";

function App() {
  const { todos, loading, error, addTodo, updateTodo, toggleTodo, removeTodo } = useTodos();

  const doneCount = todos.filter((t) => t.completed).length;
  const progress = todos.length === 0 ? 0 : Math.round((doneCount / todos.length) * 100);

  return (
    <main className="todo-app">
      <div className="todo-card">
        <header className="todo-header">
          <h1>Todo List</h1>
          {todos.length > 0 && (
            <div className="todo-progress">
              <div className="todo-progress__bar">
                <div className="todo-progress__fill" style={{ width: `${progress}%` }} />
              </div>
              <span className="todo-progress__label">
                {doneCount}/{todos.length} hoàn thành
              </span>
            </div>
          )}
        </header>

        <TodoForm onAdd={addTodo} />
        <TodoList
          todos={todos}
          loading={loading}
          error={error}
          onToggle={toggleTodo}
          onUpdate={updateTodo}
          onRemove={removeTodo}
        />
      </div>
    </main>
  );
}

export default App;
