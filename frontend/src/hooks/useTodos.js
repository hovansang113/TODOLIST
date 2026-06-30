import { useCallback, useEffect, useState } from "react";
import todoService from "../service/toDoService";

export function useTodos() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTodos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await todoService.getAll();
      setTodos(data);
    } catch (err) {
      setError(err.response?.data?.message ?? "Không thể tải danh sách todo");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const addTodo = useCallback(async (todo) => {
    const created = await todoService.create(todo);
    setTodos((prev) => [...prev, created]);
  }, []);

  const updateTodo = useCallback(async (id, todo) => {
    const updated = await todoService.update(id, todo);
    setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)));
  }, []);

  const toggleTodo = useCallback(async (id) => {
    const updated = await todoService.toggle(id);
    setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)));
  }, []);

  const removeTodo = useCallback(async (id) => {
    await todoService.remove(id);
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return { todos, loading, error, addTodo, updateTodo, toggleTodo, removeTodo, refresh: fetchTodos };
}
