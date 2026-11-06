import { api } from "../../../services/api.js";

export const getOrders = () => api("/orders");
export const createOrder = (order) => api("/orders", "POST", order);
export const updateOrderStatus = (id, status) => api(`/orders/${id}`, "PUT", { status });
export const deleteOrder = (id) => api(`/orders/${id}`, "DELETE");
export const cleanOrderDb = () => api("/orders", "DELETE");
