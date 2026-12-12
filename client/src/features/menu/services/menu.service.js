import api from "../../../lib/axios";

const getMenuItems = async (filters = {}) => {
  const { data } = await api.get("/menu", { params: filters });
  return data.items;
};

const getMenuItemById = async (id) => {
  const { data } = await api.get(`/menu/${id}`);
  return data.item;
};

const createMenuItem = async (payload) => {
  const { data } = await api.post("/menu", payload);
  return data;
};

const updateMenuItem = async (id, updates) => {
  const { data } = await api.patch(`/menu/${id}`, updates);
  return data.item;
};

const deleteMenuItem = async (id) => {
  const { data } = await api.delete(`/menu/${id}`);
  return data;
};

const getMenuQrCode = async () => {
  const { data } = await api.get("/menu/qr");
  return data;
};


export {
  getMenuItems,
  getMenuItemById,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
  getMenuQrCode,
};
