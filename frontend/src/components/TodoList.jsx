import TodoItem from "./TodoItem";

function TodoList({ todos, loading, error, onToggle, onUpdate, onRemove }) {
  if (loading) return <p className="todo-list__status">Đang tải...</p>;
  if (error) return <p className="todo-list__status todo-list__status--error">{error}</p>;
  if (todos.length === 0) return <p className="todo-list__status">Chưa có todo nào</p>;

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onUpdate={onUpdate} onRemove={onRemove} />
      ))}
    </ul>
  );
}

export default TodoList;
