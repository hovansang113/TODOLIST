import axiosClient from "../api/axiosClient";
import { TODO_ENDPOINTS } from "../constants/apiEndpoints";

const todoService = {
  getAll: () => axiosClient.get(TODO_ENDPOINTS.base).then((res) => res.data),

  getById: (id) => axiosClient.get(TODO_ENDPOINTS.byId(id)).then((res) => res.data),

  create: (todo) => axiosClient.post(TODO_ENDPOINTS.base, todo).then((res) => res.data),

  update: (id, todo) => axiosClient.put(TODO_ENDPOINTS.byId(id), todo).then((res) => res.data),

  toggle: (id) => axiosClient.patch(TODO_ENDPOINTS.toggle(id)).then((res) => res.data),

  remove: (id) => axiosClient.delete(TODO_ENDPOINTS.byId(id)),
};

export default todoService;
