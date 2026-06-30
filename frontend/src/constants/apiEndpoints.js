export const TODO_ENDPOINTS = {
  base: "/todos/",
  byId: (id) => `/todos/${id}`,
  toggle: (id) => `/todos/${id}/toggle-complete`,
};
