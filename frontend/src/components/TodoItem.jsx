import { useState } from "react";

function TodoItem({ todo, onToggle, onUpdate, onRemove }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(todo.title);
  const [description, setDescription] = useState(todo.description ?? "");

  const startEdit = () => {
    setTitle(todo.title);
    setDescription(todo.description ?? "");
    setEditing(true);
  };

  const saveEdit = async () => {
    if (!title.trim()) return;
    await onUpdate(todo.id, { title: title.trim(), description: description.trim(), completed: todo.completed });
    setEditing(false);
  };

  if (editing) {
    return (
      <li className="todo-item todo-item--editing">
        <input value={title} onChange={(e) => setTitle(e.target.value)} autoFocus />
        <input value={description} onChange={(e) => setDescription(e.target.value)} />
        <div className="todo-item__actions">
          <button type="button" onClick={saveEdit}>Lưu</button>
          <button type="button" onClick={() => setEditing(false)}>Huỷ</button>
        </div>
      </li>
    );
  }

  return (
    <li className={`todo-item ${todo.completed ? "todo-item--done" : ""}`}>
      <label className="todo-item__main">
        <input
          type="checkbox"
          className="todo-item__checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        <div className="todo-item__text">
          <p className="todo-item__title">{todo.title}</p>
          {todo.description && <p className="todo-item__description">{todo.description}</p>}
        </div>
      </label>
      <div className="todo-item__actions">
        <button type="button" onClick={startEdit}>Sửa</button>
        <button type="button" onClick={() => onRemove(todo.id)}>Xoá</button>
      </div>
    </li>
  );
}

export default TodoItem;
