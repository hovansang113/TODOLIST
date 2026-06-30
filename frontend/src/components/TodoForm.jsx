import { useState } from "react";

function TodoForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError("Title không được để trống");
      return;
    }

    setSubmitting(true);
    setError(null);
    try {
      await onAdd({ title: title.trim(), description: description.trim() });
      setTitle("");
      setDescription("");
    } catch (err) {
      setError(err.response?.data?.message ?? "Tạo todo thất bại");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <div className="todo-form__row">
        <input
          type="text"
          placeholder="Bạn cần làm gì?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={submitting}
        />
        <button type="submit" disabled={submitting}>
          {submitting ? "Đang thêm..." : "Thêm"}
        </button>
      </div>
      <input
        type="text"
        placeholder="Mô tả (tuỳ chọn)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        disabled={submitting}
        className="todo-form__description"
      />
      {error && <p className="todo-form__error">{error}</p>}
    </form>
  );
}

export default TodoForm;
