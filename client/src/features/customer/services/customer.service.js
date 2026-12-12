import api from "../../../lib/axios";

const getRestaurantMenu = async (restaurantId) => {
  const { data } = await api.get(`/menu/restaurant/${restaurantId}`);
  return data;
};

const submitCustomerForm = async (restaurantId, payload) => {
  const { data } = await api.post(`/customers/restaurant/${restaurantId}`, payload);
  return data;
};

export { getRestaurantMenu, submitCustomerForm };
